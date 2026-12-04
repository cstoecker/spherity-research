# Post-quantum TLS check (prototype)

A small tool that reports whether a public website negotiates post-quantum key
exchange over TLS 1.3 (X25519MLKEM768, RFC 10024) and which older TLS versions
it still accepts. Status: prototype, not wired into the Jekyll site, not deployed.

## Why it has two parts

A page on GitHub Pages cannot do this alone. Browser JavaScript has no access to
raw TCP sockets or to the details of a TLS handshake with another site, so the
handshake has to be opened from a server.

- `web/` is the static page (HTML, CSS, JavaScript, no dependencies). It can be
  hosted in `docs/` once it is adapted to the site layout and validators.
- `probe/` is the server side. `core.mjs` builds ClientHello messages by hand and
  reads the server's first reply; it completes no handshake and does no
  cryptography. `handler.mjs` validates the request. `worker.mjs` is an adapter
  for a Cloudflare Worker, `node-server.mjs` a local development server.

The "check my browser" button needs no probe. It asks
`pq.cloudflareresearch.com/cdn-cgi/trace`, only after a click.

## Run and test locally

```bash
node --test pq-check/probe/test/probe.test.mjs
```

```bash
node pq-check/probe/node-server.mjs
```

The tests start local TLS servers and need Node with OpenSSL 3.5 or later.

## Safeguards in the probe

- Public DNS names only; IP literals, single-label and internal names are rejected.
- Port 443 only. The Node opener refuses private and reserved addresses and
  connects to the address it checked.
- Calls are limited to listed origins, and to a rate per client.
- No host name, result or client address is logged or stored.

## Not done yet

- `worker.mjs` has not been run in the Workers runtime.
- The probe has only been run against local TLS servers (OpenSSL 3.5), not
  against servers on the internet.
- Hosting for the probe, a rate limit at the edge, and the page's integration
  into the site (layout, metadata, validators, privacy notice) are open.
