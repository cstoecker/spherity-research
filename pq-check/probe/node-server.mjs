// Local development server: serves the built site (default ../../_site) under
// /spherity-research/ and the probe at /check. For local use only; the hosted
// probe is the Lambda adapter in lambda.mjs.
//
//   pnpm run build:preview && node pq-check/probe/node-server.mjs
//   open http://127.0.0.1:8787/spherity-research/pqc-checker.html
//
// PQ_CHECK_TEST_MAP (optional, development only) maps host names to local test
// servers, for example "hybrid-demo.org=127.0.0.1:9443".

import { readFile } from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHandler } from "./handler.mjs";
import { connectTo, openPublic } from "./node-open.mjs";

const siteRoot = path.resolve(process.env.PQ_CHECK_SITE_DIR || path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "_site"));
const prefix = "/spherity-research/";
const port = Number(process.env.PORT || 8787);
const origin = `http://127.0.0.1:${port}`;
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".json": "application/json",
};

const testMap = new Map(
  String(process.env.PQ_CHECK_TEST_MAP || "")
    .split(",")
    .filter(Boolean)
    .map((entry) => entry.split("=")),
);
const open = (host) => {
  const target = testMap.get(host);
  if (!target) return openPublic(host);
  const [address, targetPort] = target.split(":");
  return connectTo(address, Number(targetPort));
};

// Ten checks a minute for each client address, kept in memory.
const seen = new Map();
function allow(key) {
  const now = Date.now();
  const recent = (seen.get(key) || []).filter((time) => now - time < 60_000);
  if (recent.length >= 10) return false;
  recent.push(now);
  seen.set(key, recent);
  return true;
}

const handle = createHandler({ open, allowedOrigins: [origin], allow, clientKey: (request) => request.headers.get("x-client") || "local" });

http
  .createServer(async (req, res) => {
    try {
      const url = new URL(req.url, origin);
      if (url.pathname === "/check") {
        const headers = new Headers();
        for (const [name, value] of Object.entries(req.headers)) if (typeof value === "string") headers.set(name, value);
        headers.set("x-client", req.socket.remoteAddress || "local");
        const response = await handle(new Request(url, { method: req.method, headers }));
        res.writeHead(response.status, Object.fromEntries(response.headers));
        res.end(await response.text());
        return;
      }
      if (!url.pathname.startsWith(prefix)) {
        res.writeHead(404).end("Not found");
        return;
      }
      const relative = decodeURIComponent(url.pathname.slice(prefix.length)) || "index.html";
      const file = path.resolve(siteRoot, relative);
      if (file !== siteRoot && !file.startsWith(siteRoot + path.sep)) {
        res.writeHead(404).end("Not found");
        return;
      }
      let body = await readFile(file);
      if (relative === "pqc-checker.html") {
        // Point the page at this server's probe for local testing.
        body = Buffer.from(body.toString("utf8").replace(/data-pq-endpoint=(""|''|(?=[\s>]))/, 'data-pq-endpoint="same-origin"'));
      }
      res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream", "x-content-type-options": "nosniff" });
      res.end(body);
    } catch (error) {
      res.writeHead(error && error.code === "ENOENT" ? 404 : 500).end("Not found");
    }
  })
  .listen(port, "127.0.0.1", () => console.log(`pq-check dev server on ${origin}`));
