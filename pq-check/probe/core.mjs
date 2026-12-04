// Post-quantum TLS probe: builds TLS ClientHello messages by hand and reads the
// server's first reply. It never completes a handshake and performs no
// cryptography, so it runs unchanged in Node and in a serverless runtime that
// offers raw TCP sockets.
//
// References: RFC 8446 (TLS 1.3), RFC 10024 (X25519MLKEM768), RFC 8996
// (TLS 1.0 and 1.1 deprecated).

export const GROUPS = Object.freeze({
  0x11ec: { name: "X25519MLKEM768", postQuantum: true },
  0x11eb: { name: "SecP256r1MLKEM768", postQuantum: true },
  0x11ed: { name: "SecP384r1MLKEM1024", postQuantum: true },
  0x001d: { name: "X25519", postQuantum: false },
  0x0017: { name: "secp256r1", postQuantum: false },
  0x0018: { name: "secp384r1", postQuantum: false },
  0x0019: { name: "secp521r1", postQuantum: false },
  0x001e: { name: "X448", postQuantum: false },
});

export const VERSIONS = Object.freeze({
  0x0304: "TLS 1.3",
  0x0303: "TLS 1.2",
  0x0302: "TLS 1.1",
  0x0301: "TLS 1.0",
});

const X25519MLKEM768 = 0x11ec;
const X25519 = 0x001d;

// RFC 8446, section 4.1.3: a ServerHello with this random is a HelloRetryRequest.
const HRR_RANDOM = Uint8Array.from([
  0xcf, 0x21, 0xad, 0x74, 0xe5, 0x9a, 0x61, 0x11, 0xbe, 0x1d, 0x8c, 0x02, 0x1e, 0x65, 0xb8, 0x91,
  0xc2, 0xa2, 0x11, 0x16, 0x7a, 0xbb, 0x8c, 0x5e, 0x07, 0x9e, 0x09, 0xe2, 0xc8, 0xa8, 0x33, 0x9c,
]);

const TLS13_SUITES = [0x1301, 0x1302, 0x1303];
const TLS12_SUITES = [
  0xc02b, 0xc02f, 0xc02c, 0xc030, 0xcca9, 0xcca8, // ECDHE with AES-GCM and ChaCha20
  0xc009, 0xc013, 0xc00a, 0xc014, // ECDHE with AES-CBC
  0x009c, 0x009d, 0x002f, 0x0035, // RSA key transport
];
const LEGACY_SUITES = [0xc009, 0xc013, 0xc00a, 0xc014, 0x002f, 0x0035, 0x000a];
const SIGNATURE_ALGORITHMS = [
  0x0403, 0x0503, 0x0603, 0x0807, 0x0808, 0x0804, 0x0805, 0x0806, 0x0401, 0x0501, 0x0601, 0x0201,
];

class Writer {
  constructor() {
    this.bytes = [];
  }
  u8(value) {
    this.bytes.push(value & 0xff);
    return this;
  }
  u16(value) {
    this.bytes.push((value >> 8) & 0xff, value & 0xff);
    return this;
  }
  raw(data) {
    for (const byte of data) this.bytes.push(byte);
    return this;
  }
  // Length-prefixed vector; `size` is the width of the length field in bytes.
  vector(size, build) {
    const inner = new Writer();
    build(inner);
    const length = inner.bytes.length;
    for (let shift = (size - 1) * 8; shift >= 0; shift -= 8) this.bytes.push((length >> shift) & 0xff);
    return this.raw(inner.bytes);
  }
  done() {
    return Uint8Array.from(this.bytes);
  }
}

function randomBytes(length) {
  const out = new Uint8Array(length);
  globalThis.crypto.getRandomValues(out);
  return out;
}

function extension(writer, type, build) {
  writer.u16(type).vector(2, build);
}

// A syntactically valid X25519MLKEM768 client share (RFC 10024, section 4.1):
// an ML-KEM-768 encapsulation key followed by an X25519 share. The ML-KEM part
// is the all-zero polynomial vector, which passes the FIPS 203 modulus check.
// The handshake is abandoned after the server's first flight, so the key is
// never used to protect anything.
function hybridClientShare() {
  const share = new Uint8Array(1184 + 32);
  share.set(randomBytes(32), 1152); // rho
  share.set(randomBytes(32), 1184); // X25519
  return share;
}

/**
 * Build one TLS record that carries a ClientHello.
 * @param {object} options
 * @param {string} options.host        Server name for SNI.
 * @param {number} options.version     Highest version offered (0x0301 to 0x0304).
 * @param {number[]} [options.groups]  supported_groups, in preference order.
 * @param {number[]} [options.shares]  Groups to send a key share for (TLS 1.3 only).
 */
export function buildClientHello({ host, version, groups = [X25519, 0x0017, 0x0018], shares = [] }) {
  const tls13 = version === 0x0304;
  const suites = tls13 ? TLS13_SUITES : version === 0x0303 ? TLS12_SUITES : LEGACY_SUITES;
  const name = new TextEncoder().encode(host);

  const body = new Writer();
  body.u16(tls13 ? 0x0303 : version); // legacy_version / client_version
  body.raw(randomBytes(32));
  body.vector(1, (w) => w.raw(tls13 ? randomBytes(32) : [])); // session id
  body.vector(2, (w) => suites.forEach((suite) => w.u16(suite)));
  body.vector(1, (w) => w.u8(0)); // null compression
  body.vector(2, (ext) => {
    extension(ext, 0x0000, (w) => w.vector(2, (list) => list.u8(0).vector(2, (n) => n.raw(name))));
    extension(ext, 0x000a, (w) => w.vector(2, (list) => groups.forEach((group) => list.u16(group))));
    extension(ext, 0x000d, (w) => w.vector(2, (list) => SIGNATURE_ALGORITHMS.forEach((alg) => list.u16(alg))));
    if (tls13) {
      extension(ext, 0x002b, (w) => w.vector(1, (list) => list.u16(0x0304)));
      extension(ext, 0x0033, (w) =>
        w.vector(2, (list) => {
          for (const group of shares) {
            const share = group === X25519MLKEM768 ? hybridClientShare() : randomBytes(32);
            list.u16(group).vector(2, (key) => key.raw(share));
          }
        }),
      );
    } else {
      extension(ext, 0x000b, (w) => w.vector(1, (list) => list.u8(0))); // uncompressed points
      extension(ext, 0x0017, () => {}); // extended_master_secret
      extension(ext, 0xff01, (w) => w.u8(0)); // renegotiation_info
    }
  });

  const handshake = new Writer().u8(1).vector(3, (w) => w.raw(body.bytes));
  return new Writer()
    .u8(22)
    .u16(tls13 || version === 0x0303 ? 0x0301 : version)
    .vector(2, (w) => w.raw(handshake.bytes))
    .done();
}

function equalBytes(a, b) {
  if (a.length !== b.length) return false;
  for (let index = 0; index < a.length; index += 1) if (a[index] !== b[index]) return false;
  return true;
}

/**
 * Parse what the server has sent so far.
 * @returns {{kind:"incomplete"}|{kind:"alert",level:number,description:number}|
 *           {kind:"hello",retry:boolean,version:number,group:number|null}|{kind:"unexpected"}}
 */
export function parseServerReply(data) {
  let offset = 0;
  const handshake = [];
  while (offset + 5 <= data.length) {
    const type = data[offset];
    const length = (data[offset + 3] << 8) | data[offset + 4];
    if (length > 16384 + 256) return { kind: "unexpected" };
    if (offset + 5 + length > data.length) break;
    const fragment = data.subarray(offset + 5, offset + 5 + length);
    if (type === 21) {
      if (handshake.length === 0 && fragment.length >= 2) {
        return { kind: "alert", level: fragment[0], description: fragment[1] };
      }
      break;
    }
    if (type !== 22) {
      if (handshake.length === 0) return { kind: "unexpected" };
      break;
    }
    for (const byte of fragment) handshake.push(byte);
    offset += 5 + length;
  }
  if (handshake.length < 4) return { kind: "incomplete" };
  if (handshake[0] !== 2) return { kind: "unexpected" };
  const messageLength = (handshake[1] << 16) | (handshake[2] << 8) | handshake[3];
  if (handshake.length < 4 + messageLength) return { kind: "incomplete" };

  const message = Uint8Array.from(handshake.slice(4, 4 + messageLength));
  if (message.length < 38) return { kind: "unexpected" };
  let version = (message[0] << 8) | message[1];
  const retry = equalBytes(message.subarray(2, 34), HRR_RANDOM);
  let cursor = 34;
  cursor += 1 + message[cursor]; // session id
  cursor += 3; // cipher suite and compression method
  let group = null;
  if (cursor + 2 <= message.length) {
    const end = cursor + 2 + ((message[cursor] << 8) | message[cursor + 1]);
    cursor += 2;
    while (cursor + 4 <= end && end <= message.length) {
      const extensionType = (message[cursor] << 8) | message[cursor + 1];
      const extensionLength = (message[cursor + 2] << 8) | message[cursor + 3];
      const value = message.subarray(cursor + 4, cursor + 4 + extensionLength);
      if (extensionType === 0x002b && value.length >= 2) version = (value[0] << 8) | value[1];
      if (extensionType === 0x0033 && value.length >= 2) group = (value[0] << 8) | value[1];
      cursor += 4 + extensionLength;
    }
  }
  return { kind: "hello", retry, version, group };
}

/**
 * Send one ClientHello and read the first reply.
 * @param {(host:string)=>Promise<{write:(d:Uint8Array)=>Promise<void>,read:()=>Promise<Uint8Array|null>,close:()=>void}>} open
 */
export async function exchange(open, host, hello, timeoutMs = 6000) {
  let socket;
  let timer;
  const timeout = new Promise((resolve) => {
    timer = setTimeout(() => resolve({ kind: "timeout" }), timeoutMs);
  });
  const run = (async () => {
    socket = await open(host);
    await socket.write(buildClientHello({ host, ...hello }));
    let buffer = new Uint8Array(0);
    for (;;) {
      const reply = parseServerReply(buffer);
      if (reply.kind !== "incomplete") return reply;
      if (buffer.length > 65536) return { kind: "unexpected" };
      const chunk = await socket.read();
      if (!chunk) return { kind: "closed" };
      const next = new Uint8Array(buffer.length + chunk.length);
      next.set(buffer);
      next.set(chunk, buffer.length);
      buffer = next;
    }
  })().catch((error) => ({ kind: "error", message: String(error && error.message ? error.message : error) }));
  try {
    return await Promise.race([run, timeout]);
  } finally {
    clearTimeout(timer);
    try {
      if (socket) socket.close();
    } catch {
      // The socket is already gone.
    }
  }
}

function describeGroup(id) {
  if (id === null || id === undefined) return null;
  const known = GROUPS[id];
  return {
    id: `0x${id.toString(16).padStart(4, "0")}`,
    name: known ? known.name : "unknown",
    postQuantum: known ? known.postQuantum : false,
  };
}

function acceptsVersion(reply, version) {
  if (reply.kind === "hello") return reply.version === version ? "accepted" : "refused";
  if (reply.kind === "alert" || reply.kind === "closed") return "refused";
  return "unknown";
}

/**
 * Run the full check for one host.
 * Verdicts: "post-quantum" (a current client negotiates a hybrid group),
 * "supported-not-preferred", "classical", "no-tls13", "unreachable".
 */
export async function checkHost(open, host, { timeoutMs = 6000 } = {}) {
  // 1. What a current browser gets: hybrid and classical offered, both with key shares.
  const browser = await exchange(
    open,
    host,
    { version: 0x0304, groups: [X25519MLKEM768, X25519, 0x0017, 0x0018], shares: [X25519MLKEM768, X25519] },
    timeoutMs,
  );
  if (browser.kind === "error" || browser.kind === "timeout") {
    return { host, verdict: "unreachable", detail: browser.kind, negotiated: null, hybridSupported: null, versions: {} };
  }
  const tls13 = browser.kind === "hello" && browser.version === 0x0304;
  const negotiated = tls13 ? describeGroup(browser.group) : null;

  // 2. Only if the server did not pick the hybrid: does it support it at all?
  let hybridSupported = negotiated ? negotiated.postQuantum : false;
  if (tls13 && !hybridSupported) {
    const only = await exchange(open, host, { version: 0x0304, groups: [X25519MLKEM768], shares: [] }, timeoutMs);
    hybridSupported = only.kind === "hello" && only.group === X25519MLKEM768;
  }

  // 3. Older protocol versions, one connection each.
  const versions = { "TLS 1.3": tls13 ? "accepted" : browser.kind === "hello" ? "refused" : acceptsVersion(browser, 0x0304) };
  for (const version of [0x0303, 0x0302, 0x0301]) {
    const reply = await exchange(open, host, { version }, timeoutMs);
    versions[VERSIONS[version]] = acceptsVersion(reply, version);
  }

  let verdict = "classical";
  if (!tls13) verdict = "no-tls13";
  else if (negotiated && negotiated.postQuantum) verdict = "post-quantum";
  else if (hybridSupported) verdict = "supported-not-preferred";

  return { host, verdict, negotiated, hybridSupported, versions };
}
