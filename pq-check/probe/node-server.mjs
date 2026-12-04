// Local development server: serves the page from ../web and the probe at
// /check. For local use only; the hosted probe is the Worker in worker.mjs.
//
//   node pq-check/probe/node-server.mjs            # http://127.0.0.1:8787
//
// PQ_CHECK_TEST_MAP (optional, development only) maps host names to local test
// servers, for example "hybrid.test.example=127.0.0.1:9443".

import { readFile } from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHandler } from "./handler.mjs";
import { connectTo, openPublic } from "./node-open.mjs";

const webRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "web");
const port = Number(process.env.PORT || 8787);
const origin = `http://127.0.0.1:${port}`;
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" };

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
      const file = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
      if (!/^[a-z0-9-]+\.(html|js|css)$/.test(file)) {
        res.writeHead(404).end("Not found");
        return;
      }
      const body = await readFile(path.join(webRoot, file));
      res.writeHead(200, { "content-type": types[path.extname(file)], "x-content-type-options": "nosniff" });
      res.end(body);
    } catch {
      res.writeHead(500).end("Server error");
    }
  })
  .listen(port, "127.0.0.1", () => console.log(`pq-check dev server on ${origin}`));
