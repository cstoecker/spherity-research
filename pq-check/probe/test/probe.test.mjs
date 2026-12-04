// Runs the probe against local TLS servers. Needs a Node build whose OpenSSL
// knows X25519MLKEM768 (OpenSSL 3.5 or later) and the `openssl` command to
// create a throwaway certificate.

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import tls from "node:tls";
import { buildClientHello, checkHost, parseServerReply } from "../core.mjs";
import { createHandler, normaliseHost } from "../handler.mjs";
import { connectTo, isPublicAddress } from "../node-open.mjs";
import { createLambdaHandler } from "../lambda.mjs";

const servers = new Map();
let directory;

function listen(name, options) {
  return new Promise((resolve, reject) => {
    const server = tls.createServer(options, (socket) => socket.end());
    server.on("tlsClientError", () => {});
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      servers.set(name, server);
      resolve();
    });
  });
}

const open = (host) => connectTo("127.0.0.1", servers.get(host).address().port);

before(async () => {
  directory = mkdtempSync(path.join(os.tmpdir(), "pq-check-"));
  const key = path.join(directory, "key.pem");
  const cert = path.join(directory, "cert.pem");
  execFileSync("openssl", [
    "req", "-x509", "-newkey", "ec", "-pkeyopt", "ec_paramgen_curve:P-256", "-nodes",
    "-keyout", key, "-out", cert, "-days", "1", "-subj", "/CN=pq-check.test.example",
  ], { stdio: "ignore" });
  const base = { key: readFileSync(key), cert: readFileSync(cert) };
  await listen("hybrid.test.example", { ...base, ecdhCurve: "X25519MLKEM768:X25519:P-256" });
  await listen("classical.test.example", { ...base, ecdhCurve: "X25519:P-256" });
  await listen("prefers-classical.test.example", { ...base, ecdhCurve: "X25519:X25519MLKEM768" });
  await listen("tls12.test.example", { ...base, ecdhCurve: "X25519:P-256", maxVersion: "TLSv1.2" });
  await listen("tls13only.test.example", { ...base, ecdhCurve: "X25519MLKEM768:X25519", minVersion: "TLSv1.3" });
});

after(() => {
  for (const server of servers.values()) server.close();
  rmSync(directory, { recursive: true, force: true });
});

test("a server that offers the hybrid group negotiates it with a current client", async () => {
  const result = await checkHost(open, "hybrid.test.example");
  assert.equal(result.verdict, "post-quantum");
  assert.equal(result.negotiated.name, "X25519MLKEM768");
  assert.equal(result.versions["TLS 1.3"], "accepted");
  assert.equal(result.versions["TLS 1.2"], "accepted");
});

test("a server without the hybrid group is reported as classical", async () => {
  const result = await checkHost(open, "classical.test.example");
  assert.equal(result.verdict, "classical");
  assert.equal(result.negotiated.name, "X25519");
  assert.equal(result.hybridSupported, false);
});

test("support without preference is reported separately", async () => {
  const result = await checkHost(open, "prefers-classical.test.example");
  assert.equal(result.verdict, "supported-not-preferred");
  assert.equal(result.negotiated.name, "X25519");
  assert.equal(result.hybridSupported, true);
});

test("a server limited to TLS 1.2 is reported as having no TLS 1.3", async () => {
  const result = await checkHost(open, "tls12.test.example");
  assert.equal(result.verdict, "no-tls13");
  assert.equal(result.versions["TLS 1.3"], "refused");
  assert.equal(result.versions["TLS 1.2"], "accepted");
});

test("a TLS 1.3-only server refuses the older versions", async () => {
  const result = await checkHost(open, "tls13only.test.example");
  assert.equal(result.verdict, "post-quantum");
  assert.deepEqual(result.versions, {
    "TLS 1.3": "accepted", "TLS 1.2": "refused", "TLS 1.1": "refused", "TLS 1.0": "refused",
  });
});

test("an unreachable host is reported, not thrown", async () => {
  const result = await checkHost(() => Promise.reject(new Error("refused")), "down.test.example");
  assert.equal(result.verdict, "unreachable");
});

test("the hybrid key share has the size RFC 10024 specifies", () => {
  const record = buildClientHello({ host: "a.example", version: 0x0304, groups: [0x11ec], shares: [0x11ec] });
  const marker = [0x11, 0xec, 0x04, 0xc0]; // group, then length 1216
  const found = record.findIndex((_, i) => marker.every((byte, j) => record[i + j] === byte));
  assert.ok(found > 0);
});

test("a truncated or foreign reply is not mistaken for a ServerHello", () => {
  assert.equal(parseServerReply(new Uint8Array([22, 3, 3, 0, 50, 2, 0])).kind, "incomplete");
  assert.equal(parseServerReply(new TextEncoder().encode("HTTP/1.1 400 Bad Request\r\n\r\n")).kind, "unexpected");
  assert.deepEqual(parseServerReply(new Uint8Array([21, 3, 3, 0, 2, 2, 40])), { kind: "alert", level: 2, description: 40 });
});

test("only public DNS names are accepted", () => {
  assert.equal(normaliseHost("https://Example.org/path?x=1"), "example.org");
  assert.equal(normaliseHost("example.org."), "example.org");
  for (const bad of ["localhost", "127.0.0.1", "10.0.0.5", "[::1]", "printer.local", "db.internal", "a..b.org",
    "example.org:8443", "user@example.org", "-bad.example.org", "metadata", "169.254.169.254", "", null]) {
    assert.equal(normaliseHost(bad), null, String(bad));
  }
});

test("private and reserved addresses are refused", () => {
  for (const [address, family] of [["127.0.0.1", 4], ["10.1.2.3", 4], ["169.254.169.254", 4], ["192.168.1.1", 4],
    ["100.64.0.1", 4], ["::1", 6], ["fd00::1", 6], ["fe80::1", 6], ["::ffff:10.0.0.1", 6]]) {
    assert.equal(isPublicAddress(address, family), false, address);
  }
  assert.equal(isPublicAddress("93.184.216.34", 4), true);
  assert.equal(isPublicAddress("2606:4700::1111", 6), true);
});

test("the handler enforces origin, method, input and rate limits", async () => {
  let calls = 0;
  const handle = createHandler({
    open,
    allowedOrigins: ["https://spherity.github.io"],
    allow: () => (calls += 1) <= 1,
  });
  const get = (query, headers = {}) => handle(new Request(`https://probe.example/check${query}`, { headers }));
  assert.equal((await get("?host=localhost")).status, 400);
  assert.equal((await get("?host=hybrid.test.example", { origin: "https://evil.example" })).status, 403);
  assert.equal((await handle(new Request("https://probe.example/check", { method: "POST" }))).status, 405);
  // .example is blocked by the public-name rule, so swap the rule's input for a routable-looking alias.
  servers.set("hybrid-alias.org", servers.get("hybrid.test.example"));
  const ok = await get("?host=hybrid-alias.org", { origin: "https://spherity.github.io" });
  assert.equal(ok.status, 200);
  assert.equal(ok.headers.get("access-control-allow-origin"), "https://spherity.github.io");
  assert.equal((await ok.json()).verdict, "post-quantum");
  assert.equal((await get("?host=hybrid-alias.org")).status, 429);
});

test("the Lambda adapter maps a function URL event to the handler", async () => {
  servers.set("lambda-alias.org", servers.get("classical.test.example"));
  const handler = createLambdaHandler({ open, allowedOrigins: ["https://spherity.github.io"] });
  const event = (rawQueryString, origin) => ({
    rawPath: "/check",
    rawQueryString,
    headers: origin ? { origin } : {},
    requestContext: { http: { method: "GET", sourceIp: "198.51.100.7" } },
  });
  const ok = await handler(event("host=lambda-alias.org", "https://spherity.github.io"));
  assert.equal(ok.statusCode, 200);
  assert.equal(ok.headers["access-control-allow-origin"], "https://spherity.github.io");
  assert.equal(JSON.parse(ok.body).verdict, "classical");
  assert.equal((await handler(event("host=lambda-alias.org", "https://evil.example"))).statusCode, 403);
  assert.equal((await handler(event("host=10.0.0.1"))).statusCode, 400);
});
