// Front end for the post-quantum TLS check. All server data is written with
// textContent; nothing from the response is interpreted as HTML.
(() => {
  "use strict";

  const endpointMeta = document.querySelector('meta[name="pq-check-endpoint"]');
  const endpoint = (endpointMeta && endpointMeta.content ? endpointMeta.content : "").replace(/\/+$/, "");
  const byId = (id) => document.getElementById(id);
  const form = byId("pq-form");
  const input = byId("pq-host");
  const submit = byId("pq-submit");
  const status = byId("pq-status");
  const result = byId("pq-result");

  const VERDICTS = {
    "post-quantum": {
      chip: "Post-quantum key exchange",
      title: (host) => `${host} negotiates post-quantum key exchange.`,
      meaning: "A current browser and this server agree on a key from two secrets, one classical and one post-quantum. Traffic recorded today stays protected if either one holds.",
      next: "Next: the certificate. Signatures are still classical, so plan for post-quantum authentication and for switching the classical option off where you control both ends.",
    },
    "supported-not-preferred": {
      chip: "Supported, not chosen",
      title: (host) => `${host} supports the hybrid group but picks a classical one.`,
      meaning: "The server can do post-quantum key exchange, yet it selected a classical group for a client that offered both. Sessions with current browsers are therefore not protected against later decryption.",
      next: "Next: put the hybrid group first in the server's group preference.",
    },
    classical: {
      chip: "Classical only",
      title: (host) => `${host} does not offer post-quantum key exchange.`,
      meaning: "The server speaks TLS 1.3 but only with classical groups. Traffic recorded today can be decrypted once elliptic curves are broken.",
      next: "Next: update the TLS library or the service in front of it. OpenSSL 3.5, Go 1.24 and the large content delivery networks enable the hybrid group by default.",
    },
    "no-tls13": {
      chip: "No TLS 1.3",
      title: (host) => `${host} does not accept TLS 1.3.`,
      meaning: "Post-quantum key exchange is defined for TLS 1.3. Without it there is nothing to negotiate.",
      next: "Next: enable TLS 1.3, then the hybrid group.",
    },
  };

  const VERSION_NOTES = {
    "TLS 1.3": "Required for post-quantum key exchange.",
    "TLS 1.2": "Still common. It has no standard post-quantum key exchange.",
    "TLS 1.1": "Deprecated by RFC 8996. Should be refused.",
    "TLS 1.0": "Deprecated by RFC 8996. Should be refused.",
  };

  const ERRORS = {
    "invalid-host": "Enter a public domain name such as example.org. IP addresses and internal names are not checked.",
    "rate-limited": "Too many checks in a short time. Wait a minute and try again.",
    "origin-not-allowed": "This page is not allowed to use the probe.",
    unreachable: "The server did not answer on port 443.",
  };

  function setStatus(element, text, isError) {
    element.textContent = text;
    element.classList.toggle("error", Boolean(isError));
  }

  function render(data) {
    const verdict = VERDICTS[data.verdict];
    if (!verdict) {
      result.hidden = true;
      setStatus(status, ERRORS[data.verdict] || "The check could not be completed.", true);
      return;
    }
    result.dataset.verdict = data.verdict;
    byId("pq-chip").textContent = verdict.chip;
    byId("pq-verdict").textContent = verdict.title(data.host);
    byId("pq-meaning").textContent = verdict.meaning;
    byId("pq-next").textContent = verdict.next;
    byId("pq-negotiated").textContent = data.negotiated ? `${data.negotiated.name} (${data.negotiated.id})` : "None";
    byId("pq-hybrid").textContent = data.hybridSupported ? "Supported" : "Not supported";

    const body = byId("pq-versions");
    body.replaceChildren();
    for (const name of ["TLS 1.3", "TLS 1.2", "TLS 1.1", "TLS 1.0"]) {
      const row = document.createElement("tr");
      const answer = (data.versions && data.versions[name]) || "unknown";
      for (const text of [name, answer.charAt(0).toUpperCase() + answer.slice(1), VERSION_NOTES[name]]) {
        const cell = document.createElement("td");
        cell.textContent = text;
        row.appendChild(cell);
      }
      body.appendChild(row);
    }
    result.hidden = false;
    setStatus(status, `Checked ${new Date(data.checkedAt || Date.now()).toLocaleString()}.`, false);
    result.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const host = input.value.trim();
    if (!host) {
      setStatus(status, ERRORS["invalid-host"], true);
      return;
    }
    submit.disabled = true;
    setStatus(status, "Opening handshakes. This takes a few seconds.", false);
    try {
      const response = await fetch(`${endpoint}/check?host=${encodeURIComponent(host)}`, { headers: { accept: "application/json" } });
      const data = await response.json();
      if (!response.ok) {
        result.hidden = true;
        setStatus(status, ERRORS[data.error] || "The check could not be completed.", true);
      } else {
        render(data);
      }
    } catch {
      result.hidden = true;
      setStatus(status, "The probe could not be reached. Try again later.", true);
    } finally {
      submit.disabled = false;
    }
  });

  // The visitor's own browser: one request, only after a click, straight to Cloudflare.
  const ownButton = byId("pq-own-button");
  const ownStatus = byId("pq-own-status");
  ownButton.addEventListener("click", async () => {
    ownButton.disabled = true;
    setStatus(ownStatus, "Asking.", false);
    try {
      const response = await fetch("https://pq.cloudflareresearch.com/cdn-cgi/trace", { cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer" });
      const text = await response.text();
      const match = /^kex=(.+)$/m.exec(text);
      const kex = match ? match[1].trim().slice(0, 40) : "";
      if (!kex) setStatus(ownStatus, "The server did not report a key exchange.", true);
      else if (/MLKEM|Kyber/i.test(kex)) setStatus(ownStatus, `Your browser negotiated ${kex}. That is post-quantum key exchange.`, false);
      else setStatus(ownStatus, `Your browser negotiated ${kex}. That is classical key exchange. Update the browser or check whether a proxy on your network intercepts TLS.`, true);
    } catch {
      setStatus(ownStatus, "The request was blocked or failed.", true);
    } finally {
      ownButton.disabled = false;
    }
  });
})();
