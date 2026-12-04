// AWS Lambda adapter (Node.js runtime, function URL, payload format 2.0).
//
// Configuration, no secrets required:
//   ALLOWED_ORIGINS   comma-separated origins, e.g. https://spherity.github.io
// Leave the function URL's own CORS settings empty; this code answers CORS.
// Cap cost and abuse with reserved concurrency on the function.

import { createHandler } from "./handler.mjs";
import { openPublic } from "./node-open.mjs";

// Ten checks a minute for each client address, per warm instance.
const seen = new Map();
function allow(key) {
  const now = Date.now();
  const recent = (seen.get(key) || []).filter((time) => now - time < 60_000);
  if (recent.length >= 10) return false;
  recent.push(now);
  seen.set(key, recent);
  if (seen.size > 5000) seen.clear();
  return true;
}

export function createLambdaHandler({ open = openPublic, allowedOrigins } = {}) {
  return async function handler(event) {
    const origins = allowedOrigins || String(process.env.ALLOWED_ORIGINS || "").split(",").map((v) => v.trim()).filter(Boolean);
    const handle = createHandler({
      open,
      allowedOrigins: origins,
      allow,
      clientKey: () => event?.requestContext?.http?.sourceIp || "anonymous",
    });
    const headers = new Headers();
    for (const [name, value] of Object.entries(event?.headers || {})) if (typeof value === "string") headers.set(name, value);
    const query = event?.rawQueryString ? `?${event.rawQueryString}` : "";
    const request = new Request(`https://probe.invalid${event?.rawPath || "/"}${query}`, {
      method: event?.requestContext?.http?.method || "GET",
      headers,
    });
    const response = await handle(request);
    return {
      statusCode: response.status,
      headers: Object.fromEntries(response.headers),
      body: await response.text(),
    };
  };
}

export const handler = createLambdaHandler();
