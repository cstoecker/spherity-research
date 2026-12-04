// Node socket opener for the probe. Resolves the name first and refuses any
// address outside public unicast space, then connects to the address it
// checked, so a second DNS answer cannot redirect the connection.

import dns from "node:dns/promises";
import net from "node:net";

const blocked = new net.BlockList();
for (const [prefix, bits] of [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16],
  ["172.16.0.0", 12], ["192.0.0.0", 24], ["192.0.2.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15],
  ["198.51.100.0", 24], ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4],
]) {
  blocked.addSubnet(prefix, bits, "ipv4");
}
for (const [prefix, bits] of [
  ["::", 127], ["64:ff9b::", 96], ["100::", 64], ["2001:db8::", 32], ["fc00::", 7], ["fe80::", 10], ["ff00::", 8],
]) {
  blocked.addSubnet(prefix, bits, "ipv6");
}

export function isPublicAddress(address, family) {
  if (family === 6 && address.toLowerCase().startsWith("::ffff:")) {
    return isPublicAddress(address.slice(7), 4);
  }
  return !blocked.check(address, family === 6 ? "ipv6" : "ipv4");
}

export function wrapSocket(socket) {
  const chunks = [];
  let waiting = null;
  let ended = false;
  let failure = null;
  const settle = () => {
    if (!waiting) return;
    const { resolve, reject } = waiting;
    if (chunks.length) {
      waiting = null;
      resolve(chunks.shift());
    } else if (failure) {
      waiting = null;
      reject(failure);
    } else if (ended) {
      waiting = null;
      resolve(null);
    }
  };
  socket.on("data", (chunk) => {
    chunks.push(new Uint8Array(chunk));
    settle();
  });
  socket.on("end", () => {
    ended = true;
    settle();
  });
  socket.on("close", () => {
    ended = true;
    settle();
  });
  socket.on("error", (error) => {
    failure = error;
    settle();
  });
  return {
    write: (data) =>
      new Promise((resolve, reject) => socket.write(data, (error) => (error ? reject(error) : resolve()))),
    read: () =>
      new Promise((resolve, reject) => {
        waiting = { resolve, reject };
        settle();
      }),
    close: () => socket.destroy(),
  };
}

export function connectTo(address, port, connectTimeoutMs = 5000) {
  return new Promise((resolve, reject) => {
    const socket = net.connect({ host: address, port });
    socket.setTimeout(connectTimeoutMs, () => socket.destroy(new Error("connect timeout")));
    socket.once("error", reject);
    socket.once("connect", () => {
      socket.setTimeout(0);
      socket.removeListener("error", reject);
      resolve(wrapSocket(socket));
    });
  });
}

/** Opener for production use: public addresses only, port 443 only. */
export async function openPublic(host) {
  const answers = await dns.lookup(host, { all: true, verbatim: true });
  if (answers.length === 0 || answers.some(({ address, family }) => !isPublicAddress(address, family))) {
    throw new Error("host does not resolve to a public address");
  }
  return connectTo(answers[0].address, 443);
}
