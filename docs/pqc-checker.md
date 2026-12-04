---
layout: default
title: "PQC Checker: does a website use post-quantum key exchange?"
seo_title: "PQC Checker: Post-Quantum TLS Test for Any Website | Spherity Research"
description: "Free PQC checker. Test whether a public website negotiates post-quantum key exchange (X25519MLKEM768) over TLS 1.3 and which older TLS versions it still accepts."
og_title: "PQC Checker: is this website ready for post-quantum cryptography?"
og_description: "Cryptography is under attack from two sides. Test in seconds whether a website already protects its traffic with post-quantum key exchange."
author: "Dr. Carsten Stöcker"
affiliation: "Spherity GmbH"
date: 2026-12-04
last_modified_at: 2026-12-04
permalink: /pqc-checker.html
canonical_url: "https://spherity.github.io/spherity-research/pqc-checker.html"
schema_type: WebPage
og_type: website
lang: en
css: /assets/pq-check.css
keywords:
  - "PQC checker"
  - "post-quantum cryptography test"
  - "post-quantum TLS"
  - "X25519MLKEM768"
  - "ML-KEM"
  - "TLS 1.3 hybrid key exchange"
  - "harvest now decrypt later"
  - "crypto agility"
---

<header class="portal-header">
  <div class="portal-shell portal-nav">
    <a class="portal-brand" href="{{ '/' | relative_url }}" aria-label="Spherity Research home">
      <img src="{{ '/assets/spherity-logo-horizontal-800.webp' | relative_url }}"
           alt="Spherity"
           width="800"
           height="239">
    </a>
    <nav aria-label="Primary navigation">
      <a class="nav-cta contact-spherity" href="https://www.spherity.com/contact" rel="external">Contact Spherity <span aria-hidden="true">↗</span></a>
      <a href="{{ '/' | relative_url }}#publications">Publications</a>
      <a href="{{ '/pqc-checker.html' | relative_url }}" aria-current="page">PQC Checker</a>
      <a href="{{ '/' | relative_url }}#faq">FAQ</a>
      <a href="https://www.spherity.com/" rel="external">Spherity.com <span aria-hidden="true">↗</span></a>
    </nav>
  </div>
</header>

<main id="main-content" class="pqc-page" data-pq-endpoint="{{ site.pq_check_endpoint | escape }}">
  <section class="pqc-hero">
    <div class="portal-shell">
      <p class="eyebrow"><span></span>Cryptography under attack · PQC Checker</p>
      <h1>Does this website use post-quantum key exchange?</h1>
      <p class="pqc-lede">
        Quantum computers and AI-assisted cryptanalysis put today's public-key
        cryptography under pressure. Enter a public domain to see whether its
        traffic is already protected against being recorded now and decrypted later.
      </p>
      <form id="pq-form" class="pqc-form" action="{{ '/pqc-checker.html' | relative_url }}" method="get" novalidate>
        <label for="pq-host">Domain to check</label>
        <div class="pqc-form-row">
          <input id="pq-host" name="host" type="text" inputmode="url" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="example.org" maxlength="253" required>
          <button class="button button-primary" type="submit" id="pq-submit">Check <span aria-hidden="true">→</span></button>
        </div>
        <p id="pq-status" class="pqc-status" role="status" aria-live="polite"></p>
      </form>
      <section id="pq-result" class="pqc-result" hidden aria-labelledby="pq-verdict">
        <p class="pqc-chip" id="pq-chip"></p>
        <h2 id="pq-verdict"></h2>
        <p id="pq-meaning"></p>
        <dl class="pqc-facts">
          <div><dt>Key exchange a current client gets</dt><dd id="pq-negotiated"></dd></div>
          <div><dt>Hybrid group X25519MLKEM768</dt><dd id="pq-hybrid"></dd></div>
        </dl>
        <table class="pqc-versions">
          <caption>Protocol versions</caption>
          <thead><tr><th scope="col">Version</th><th scope="col">Server answer</th><th scope="col">Note</th></tr></thead>
          <tbody id="pq-versions"></tbody>
        </table>
        <p class="pqc-next" id="pq-next"></p>
      </section>
    </div>
  </section>

  <section class="pqc-section portal-shell" aria-labelledby="pqc-browser-title">
    <div class="pqc-split">
      <div>
        <p class="eyebrow eyebrow-dark"><span></span>Your side of the connection</p>
        <h2 id="pqc-browser-title">Check your own browser.</h2>
      </div>
      <div>
        <p>Post-quantum key exchange needs both ends. This asks a Cloudflare research server which key exchange your browser has just negotiated with it. The request goes from your browser directly to Cloudflare, which sees your IP address.</p>
        <button type="button" id="pq-own-button" class="button button-dark">Check my browser</button>
        <p id="pq-own-status" class="pqc-status pqc-status-light" role="status" aria-live="polite"></p>
      </div>
    </div>
  </section>

  <section class="pqc-section portal-shell" aria-labelledby="pqc-scope-title">
    <p class="eyebrow eyebrow-dark"><span></span>Scope</p>
    <h2 id="pqc-scope-title">What the check shows, and what it cannot.</h2>
    <div class="pqc-cards">
      <article>
        <h3>What it checks</h3>
        <ul>
          <li>The key exchange group the server selects for a TLS 1.3 client that offers both the hybrid group and classical curves, on port 443.</li>
          <li>Whether the server supports the hybrid group at all, if it selected a classical one.</li>
          <li>Whether TLS 1.2, 1.1 and 1.0 are still accepted.</li>
        </ul>
      </article>
      <article>
        <h3>What it cannot see</h3>
        <ul>
          <li>Certificates and signatures. They are classical almost everywhere, so a server that passes is protected against recorded traffic being decrypted later, not against a forged identity.</li>
          <li>Anything behind a content delivery network, and other protocols such as email, VPN or SSH.</li>
          <li>How long your data must stay secret.</li>
        </ul>
      </article>
      <article>
        <h3>How it works</h3>
        <ul>
          <li>A small probe opens a TLS handshake, reads the server's first reply and hangs up. It completes no handshake and sends no request to the site.</li>
          <li>Only public domain names on port 443 are checked.</li>
          <li>Spherity's probe keeps no record of the domains checked or the results.</li>
        </ul>
      </article>
    </div>
  </section>

  <section class="pqc-section portal-shell" aria-labelledby="pqc-why-title">
    <div class="pqc-split">
      <div>
        <p class="eyebrow eyebrow-dark"><span></span>Why it matters</p>
        <h2 id="pqc-why-title">Key exchange is the part you can fix today.</h2>
      </div>
      <div>
        <p>Traffic protected only by elliptic curves can be recorded now and decrypted once those curves are broken. The hybrid key exchange X25519MLKEM768, standardised for TLS 1.3 in <a href="https://www.rfc-editor.org/info/rfc10024" rel="external">RFC 10024</a>, combines a classical and a post-quantum secret, so a recorded session stays protected as long as one of the two holds.</p>
        <p>TLS 1.3 on its own does not give this protection. The hybrid group has to be offered by the client and chosen by the server. Authentication is a separate migration: certificates still rely on classical signatures.</p>
        <p>Websites are one layer. Organizational identity, credentials and trust registries need the same agility. <a href="{{ '/quantum-resilient-organizational-identity.html' | relative_url }}">Read the PQC Corridor paper <span aria-hidden="true">→</span></a></p>
      </div>
    </div>
    <p class="pqc-disclaimer">Results are a technical indication from one handshake at one point in time. They are not an audit, a certification, legal advice or a cryptanalysis assessment. Cryptanalysis findings are evolving quickly; follow the current guidance of your national cybersecurity authority.</p>
  </section>
</main>

<footer class="portal-footer" id="content-license">
  <div class="portal-shell footer-inner">
    <img src="{{ '/assets/spherity-logo-horizontal-800.webp' | relative_url }}"
         alt="Spherity"
         width="800"
         height="239"
         loading="lazy"
         decoding="async">
    <p>Source code is available under the <a href="https://github.com/spherity/spherity-research/blob/main/LICENSE">MIT License</a>. Spherity names and logos are excluded.</p>
    <div class="footer-contact"><p>Questions about post-quantum readiness for identity and trust infrastructure?</p><a class="button button-contact" href="https://www.spherity.com/contact" rel="external">Contact Spherity <span aria-hidden="true">↗</span></a></div>
    <p class="footer-copyright">© 2026 Spherity GmbH</p>
  </div>
</footer>

<script src="{{ '/assets/pq-check.js' | relative_url }}" defer></script>
