# PQC Checker

The PQC Checker reports whether a public website negotiates post-quantum key
exchange over TLS 1.3 (X25519MLKEM768, RFC 10024) and which older TLS versions
it still accepts.

Status: the page is part of the site. The probe is written and tested locally
but not hosted, so the domain check is switched off until an address is set.

## Parts

| Part | Where | Runs on |
| --- | --- | --- |
| Page | `docs/pqc-checker.md`, `docs/assets/pq-check.css`, `docs/assets/pq-check.js` | GitHub Pages |
| Homepage section | `docs/index.md` (`#pqc-checker`), styles in `docs/assets/site.css` | GitHub Pages |
| Probe | `pq-check/probe/` | A server you host (see below) |

A page on GitHub Pages cannot do the domain check alone. Browser JavaScript has
no access to raw TCP sockets or to the details of a TLS handshake with another
site, so the handshake has to be opened from a server. That server is the probe.

The "Check my browser" button needs no probe. It asks
`pq.cloudflareresearch.com/cdn-cgi/trace` from the visitor's browser, only
after a click.

## What the probe does

`core.mjs` builds ClientHello messages by hand and reads the server's first
reply. It completes no handshake, does no cryptography and sends no request to
the site.

1. A hello like a current browser's: it offers X25519MLKEM768 and classical
   groups. The group in the ServerHello is what such a client gets.
2. If the server chose a classical group: a hello that offers only
   X25519MLKEM768. A HelloRetryRequest for that group means the server supports
   it but does not prefer it.
3. One hello each for TLS 1.2, 1.1 and 1.0, to see which are still accepted.

`handler.mjs` validates the request, `node-open.mjs` opens the connection,
`lambda.mjs` adapts both to AWS Lambda, and `node-server.mjs` is a local
development server.

## Safeguards in the probe

- Public DNS names only. IP literals, single-label and internal names are rejected.
- Port 443 only. The name is resolved first; private and reserved addresses are
  refused, and the connection goes to the address that was checked.
- Calls from a browser are accepted only from the origins in `ALLOWED_ORIGINS`.
- Ten checks a minute for each client address.
- The code writes no host name, result or client address to a log or a store.

## Run and test locally

The tests start local TLS servers. They need Node with OpenSSL 3.5 or later and
the `openssl` command.

```bash
node --test pq-check/probe/test/probe.test.mjs
```

To try the page with a working domain check, build the preview and start the
development server. It serves the built site and the probe from one address.

```bash
pnpm run build:preview
```

```bash
node pq-check/probe/node-server.mjs
```

Then open `http://127.0.0.1:8787/spherity-research/pqc-checker.html`.

## Host the probe

The probe needs a runtime that can open outbound TCP connections to any public
address. AWS Lambda with a function URL fits. Cloudflare Workers do not: the
Workers documentation states that outbound TCP sockets to Cloudflare IP ranges
are blocked, so a Worker could not check any site that sits behind Cloudflare.

Lambda settings:

- Runtime: Node.js 22 or later, architecture of your choice.
- Code: the four files `core.mjs`, `handler.mjs`, `node-open.mjs` and
  `lambda.mjs` in the package root. There are no dependencies.
- Handler: `lambda.handler`.
- Timeout: 60 seconds. Memory: 256 MB is enough.
- Environment variable `ALLOWED_ORIGINS`: `https://spherity.github.io`.
- Function URL with auth type `NONE`. Leave the function URL's own CORS
  settings empty; the code answers CORS itself.
- Reserved concurrency: a small number, to cap cost and abuse.
- No VPC attachment and no execution-role permissions beyond basic logging.

The probe needs no secrets. Deploy it through the normal change process.

## Connect the page

Set the function URL, without a trailing slash, in `docs/_config.yml`:

```yaml
pq_check_endpoint: "https://<FUNCTION_URL_ID>.lambda-url.<REGION>.on.aws"
```

While the value is empty the page disables the domain form and says so. The
homepage form hands the entered domain to the page as `?host=`, and the page
runs the check on load once an endpoint is set.

## Not verified

- The probe has only been run against local TLS servers (OpenSSL 3.5), not
  against servers on the internet.
- `lambda.mjs` is covered by a test with a function-URL event but has not been
  run in AWS.
- The page passes the repository's Node preview build and validators. The
  production Jekyll build on GitHub Pages has not been run.

## Before going live

- Security review of the probe and its hosting.
- Privacy review. The probe host sees the visitor's IP address and the domain
  entered. The browser check sends the visitor's IP address to Cloudflare.
- Results are a technical indication from one handshake at one point in time.
  They are not an audit, a certification or a cryptanalysis assessment.
