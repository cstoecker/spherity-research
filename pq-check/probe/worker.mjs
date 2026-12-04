// Cloudflare Worker adapter. Not exercised in this repository's tests: the
// Workers TCP socket API is only available in the Workers runtime. Verify with
// `wrangler dev` before deploying.
//
// Configuration (wrangler.toml, no secrets required):
//   [vars]
//   ALLOWED_ORIGINS = "https://spherity.github.io"
//   [[unsafe.bindings]] or a rate limiting rule for /check is recommended.

import { connect } from "cloudflare:sockets";
import { createHandler } from "./handler.mjs";

async function open(host) {
  // Workers cannot reach private address space, and port 443 is fixed here.
  const socket = connect({ hostname: host, port: 443 }, { secureTransport: "off", allowHalfOpen: false });
  const writer = socket.writable.getWriter();
  const reader = socket.readable.getReader();
  return {
    write: (data) => writer.write(data),
    read: async () => {
      const { value, done } = await reader.read();
      return done ? null : value;
    },
    close: () => {
      socket.close().catch(() => {});
    },
  };
}

export default {
  async fetch(request, env) {
    const allowedOrigins = String(env.ALLOWED_ORIGINS || "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);
    const handle = createHandler({
      open,
      allowedOrigins,
      clientKey: (req) => req.headers.get("cf-connecting-ip") || "anonymous",
      allow: async (key) => {
        if (!env.RATE_LIMITER) return true;
        const { success } = await env.RATE_LIMITER.limit({ key });
        return success;
      },
    });
    return handle(request);
  },
};
