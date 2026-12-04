// Runtime-neutral HTTP handler for the probe. The adapters (local Node server,
// AWS Lambda) pass in a socket opener; everything that decides *whether* to
// connect lives here so that every runtime applies the same rules.

import { checkHost } from "./core.mjs";

const BLOCKED_SUFFIXES = [
  ".local", ".localhost", ".internal", ".intranet", ".lan", ".home", ".corp", ".home.arpa",
  ".test", ".example", ".invalid", ".onion",
];

/**
 * Accept only public DNS host names. IP literals, single-label names and
 * internal suffixes are rejected so the probe cannot be pointed at private
 * infrastructure. Returns the normalised name, or null.
 */
export function normaliseHost(input) {
  if (typeof input !== "string") return null;
  let host = input.trim().toLowerCase();
  host = host.replace(/^[a-z][a-z0-9+.-]*:\/\//, "").replace(/[/?#].*$/, "").replace(/\.$/, "");
  if (host.length < 4 || host.length > 253) return null;
  if (!/^[a-z0-9.-]+$/.test(host)) return null; // also rejects ports, user info and IPv6 literals
  const labels = host.split(".");
  if (labels.length < 2) return null;
  if (labels.some((label) => !/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/.test(label))) return null;
  if (!/^[a-z]{2,63}$/.test(labels[labels.length - 1]) && !/^xn--[a-z0-9-]{1,59}$/.test(labels[labels.length - 1])) {
    return null; // a numeric last label would be an IPv4 literal
  }
  if (BLOCKED_SUFFIXES.some((suffix) => host === suffix.slice(1) || host.endsWith(suffix))) return null;
  return host;
}

function json(status, body, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });
}

/**
 * @param {object} options
 * @param {(host:string)=>Promise<object>} options.open   Opens a TCP socket to the host on port 443.
 * @param {string[]} options.allowedOrigins               Exact origins allowed to call the probe.
 * @param {(key:string)=>Promise<boolean>|boolean} [options.allow]  Rate limiter; false rejects.
 * @param {(request:Request)=>string} [options.clientKey] Key for the rate limiter.
 */
export function createHandler({ open, allowedOrigins, allow = () => true, clientKey = () => "anonymous" }) {
  return async function handle(request) {
    const origin = request.headers.get("origin");
    const cors = { vary: "Origin" };
    if (origin && allowedOrigins.includes(origin)) cors["access-control-allow-origin"] = origin;

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: { ...cors, "access-control-allow-methods": "GET", "access-control-max-age": "86400" },
      });
    }
    if (request.method !== "GET") return json(405, { error: "method-not-allowed" }, cors);
    // Browsers always send Origin on cross-origin requests. Rejecting others
    // keeps the probe from being embedded in sites it was not built for.
    if (origin && !allowedOrigins.includes(origin)) return json(403, { error: "origin-not-allowed" }, cors);

    const url = new URL(request.url);
    if (url.pathname !== "/check") return json(404, { error: "not-found" }, cors);
    const host = normaliseHost(url.searchParams.get("host"));
    if (!host) return json(400, { error: "invalid-host" }, cors);
    if (!(await allow(clientKey(request)))) return json(429, { error: "rate-limited" }, { ...cors, "retry-after": "60" });

    // No host name, result or client address is written to a log or a store.
    const result = await checkHost(open, host);
    return json(200, { ...result, checkedAt: new Date().toISOString() }, cors);
  };
}
