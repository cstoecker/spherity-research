// Reading the Fault Lines: standalone weekly map with a time journey.
// Plain browser JavaScript, no dependencies. Data: ./data/register.json.
// All data is written to the page with textContent or attributes, never as HTML.
(() => {
  "use strict";
  const SVG_NS = "http://www.w3.org/2000/svg";
  const root = document.getElementById("fault-lines-app");
  if (!root) return;

  const $ = selector => root.querySelector(selector);
  const el = (tag, attrs = {}, text) => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) if (value !== undefined && value !== null) node.setAttribute(key, value);
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const svgEl = (tag, attrs = {}) => {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    return node;
  };
  const safeUrl = url => (/^https:\/\//.test(url) ? url : null);
  const DAY = 86400000;
  const parseDate = iso => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));
  const fmtDate = ms => new Date(ms).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

  const state = { data: null, theme: "all", kinds: new Set(["incident", "response", "capability"]), region: "world", step: 0, steps: [], selected: null, playing: null };

  // ------------------------------------------------------------- projection
  let P, MAP_H;
  const project = (lon, lat) => [(lon - P.west) * (P.width / (P.east - P.west)), (P.north - lat) * (P.width / (P.east - P.west))];
  const REGIONS = {
    world: { label: "World", box: null },
    "north-america": { label: "North America", lon: [-128, -62], latCenter: 37 },
    europe: { label: "Europe", lon: [-28, 49], latCenter: 50.6 }
  };
  const regionBox = id => {
    const region = REGIONS[id];
    if (!region.lon) return [0, 0, P.width, MAP_H];
    const [x0] = project(region.lon[0], 0);
    const [x1] = project(region.lon[1], 0);
    const w = x1 - x0;
    const h = w * (MAP_H / P.width);
    const [, yc] = project(0, region.latCenter);
    return [x0, Math.max(0, yc - h / 2), w, h];
  };

  // ----------------------------------------------------------------- render
  const map = $("#fl-map");
  const markerLayer = svgEl("g", { class: "markers" });
  const themeById = id => state.data.themes.find(theme => theme.id === id);

  const matches = item => state.kinds.has(item.kind) && (state.theme === "all" || item.themes.includes(state.theme));
  const stepEnd = () => state.steps[state.step] + 6 * DAY;
  const inTime = item => parseDate(item.date) <= stepEnd();

  function glyph(item, k) {
    const g = svgEl("g");
    if (item.kind === "incident") {
      const r = [2.4, 3.2, 4.1, 5][item.severity - 1] * k;
      if (item.burst) g.append(svgEl("circle", { r: r + 1.9 * k, fill: "none", stroke: "#f8a86b", "stroke-width": 0.9 * k }));
      g.append(svgEl("circle", { r, fill: item.ai_stated ? "#f8a86b" : "#0b2f4a", stroke: "#f8a86b", "stroke-width": 1.1 * k }));
      return [g, r + (item.burst ? 1.9 * k : 0)];
    }
    if (item.kind === "response") {
      const s = 3.3 * k;
      g.append(svgEl("rect", { x: -s, y: -s, width: 2 * s, height: 2 * s, transform: "rotate(45)", fill: "#2ef0bf", stroke: "#0b2f4a", "stroke-width": 0.6 * k }));
      return [g, s * 1.42];
    }
    const s = 3.4 * k;
    g.append(svgEl("rect", { x: -s, y: -s, width: 2 * s, height: 2 * s, rx: 0.8 * k, fill: "#8fd0ff", stroke: "#0b2f4a", "stroke-width": 0.6 * k }));
    g.append(svgEl("path", { d: `M${-s * 0.55} 0H${s * 0.55}M0 ${-s * 0.55}V${s * 0.55}`, stroke: "#0b2f4a", "stroke-width": 0.9 * k }));
    return [g, s * 1.42];
  }

  function renderMap() {
    const box = regionBox(state.region);
    map.setAttribute("viewBox", box.map(n => n.toFixed(2)).join(" "));
    const zoom = P.width / box[2];
    const k = 1.55 / Math.pow(zoom, 0.72);
    const focusedId = document.activeElement?.closest?.(".marker")?.dataset.id;
    markerLayer.replaceChildren();

    const items = state.data.cases.filter(inTime);
    // Spread markers that would overlap, with a leader line to the true place.
    const placed = items.map(item => ({ item, xy: project(item.lon, item.lat) }));
    const groups = [];
    const near = 7 * k;
    for (const entry of placed) {
      const group = groups.find(g => Math.hypot(g.xy[0] - entry.xy[0], g.xy[1] - entry.xy[1]) < near);
      if (group) group.members.push(entry); else groups.push({ xy: entry.xy, members: [entry] });
    }
    const leaders = svgEl("g");
    const glyphs = svgEl("g");
    for (const group of groups) {
      const n = group.members.length;
      group.members.forEach((entry, index) => {
        let [x, y] = entry.xy;
        if (n > 1) {
          const angle = -Math.PI / 2 + (2 * Math.PI * index) / n;
          const radius = (5.5 + n * 1.3) * k;
          x = group.xy[0] + radius * Math.cos(angle);
          y = group.xy[1] + radius * Math.sin(angle);
          leaders.append(svgEl("line", { class: "leader", x1: entry.xy[0], y1: entry.xy[1], x2: x, y2: y }));
        }
        const { item } = entry;
        const [shape, extent] = glyph(item, k);
        const marker = svgEl("g", {
          class: "marker", transform: `translate(${x.toFixed(2)} ${y.toFixed(2)})`, tabindex: "0", role: "button",
          "data-id": item.id, "aria-label": `${item.title}. ${item.place}. ${item.date_label}. ${labelFor("kinds", item.kind)}.`
        });
        marker.append(svgEl("circle", { class: "hit", r: Math.max(extent + 1.2 * k, 6.5 * k), fill: "transparent" }));
        marker.append(shape);
        if (!matches(item)) marker.classList.add("is-dim");
        if (state.selected === item.id) marker.classList.add("is-selected");
        glyphs.append(marker);
      });
      if (n > 1) leaders.append(svgEl("circle", { cx: group.xy[0], cy: group.xy[1], r: 1 * k, fill: "#eef3f7" }));
    }
    markerLayer.append(leaders, glyphs);
    if (focusedId) markerLayer.querySelector(`[data-id="${CSS.escape(focusedId)}"]`)?.focus();
  }

  const labelFor = (list, id) => state.data[list].find(entry => entry.id === id)?.label || id;

  function renderDetail() {
    const panel = $("#fl-detail");
    panel.replaceChildren();
    const item = state.data.cases.find(c => c.id === state.selected);
    if (!item) {
      const visible = state.data.cases.filter(c => inTime(c) && matches(c));
      panel.append(el("p", { class: "kicker" }, "This view"));
      panel.append(el("h3", {}, state.theme === "all" ? "All themes" : themeById(state.theme).label));
      if (state.theme !== "all") panel.append(el("p", {}, themeById(state.theme).summary));
      panel.append(el("p", {}, `${visible.length} entries on the map for this view. Select a marker or a row in the list to read the case and its sources.`));
      return;
    }
    panel.append(el("p", { class: "kicker" }, labelFor("kinds", item.kind)));
    panel.append(el("h3", {}, item.title));
    panel.append(el("p", { class: "row" }, `${item.date_label} · ${item.place}`));
    const badges = el("p", { class: "row" });
    badges.append(el("span", { class: `badge ${item.evidence}` }, labelFor("evidence_labels", item.evidence)));
    if (item.kind === "incident") {
      const sev = state.data.severity_scale.find(s => s.level === item.severity);
      badges.append(document.createTextNode(` Severity ${item.severity}: ${sev.label}. ${item.ai_stated ? "AI use stated by victim or authority." : "AI use not stated."}${item.burst ? " Part of a burst." : ""}`));
    }
    panel.append(badges);
    if (parseDate(item.date) < state.steps[0]) panel.append(el("p", { class: "row" }, "Dated before the register window; shown as context from the first week."));
    if (item.precision !== "city") panel.append(el("p", { class: "row" }, item.precision === "country" ? "Placed at the country, not a site." : "Placed at the organisation's headquarters."));
    panel.append(el("p", {}, item.summary));
    if (item.themes.length) {
      const tags = el("div", { class: "theme-tags" });
      for (const id of item.themes) { const t = themeById(id); tags.append(el("span", { class: "theme-tag" }, `${t.number} ${t.label}`)); }
      panel.append(tags);
    }
    const pats = patternsOf(item).map(id => patternList().find(x => x.id === id)).filter(Boolean);
    if (pats.length) {
      const row = el("p", { class: "row pattern-row" }, "Patterns: ");
      pats.forEach((p, i) => {
        const id = p.id;
        if (i) row.append(document.createTextNode(" · "));
        row.append(el("a", { href: `patterns/#${id}` }, `${p.code} ${p.label}`));
      });
      panel.append(row);
    }
    panel.append(el("p", { class: "row" }, "Sources"));
    const list = el("ul");
    for (const source of item.sources) {
      const li = el("li");
      const url = safeUrl(source.url);
      if (url) li.append(el("a", { href: url, rel: "external noopener", target: "_blank" }, source.label)); else li.textContent = source.label;
      list.append(li);
    }
    panel.append(list);
  }

  // ------------------------------------------------- table: filter, search, pages
  // Applies on top of the map view (themes, kinds, time journey): search text, a date range,
  // evidence, severity, sector, AI stated; then 10, 20 or 50 rows per page.
  const table = { q: "", from: "", to: "", evidence: "", severity: "", sector: "", pattern: "", ai: false, size: 20, page: 0 };
  // The nine patterns (data.patterns): each entry lists its pattern ids in "patterns"; older data has only the primary
  // "pattern" label, which is mapped to its id here.
  const patternList = () => state.data.patterns || [];
  const patternsOf = item => item.patterns || (item.pattern ? patternList().filter(p => p.label === item.pattern).map(p => p.id) : []);
  const patternCount = id => state.data.cases.filter(c => patternsOf(c).includes(id)).length;
  let showPattern = null;   // set by buildTableTools
  const searchText = item => [item.title, item.place, item.summary, item.sector, item.date_label, item.pattern, ...(item.sources || []).map(s => s.label)].filter(Boolean).join(" ").toLowerCase();
  const tableMatch = item => {
    if (table.pattern && !patternsOf(item).includes(table.pattern)) return false;
    if (table.q && !table.q.toLowerCase().split(/\s+/).filter(Boolean).every(w => searchText(item).includes(w))) return false;
    if (table.from && item.date < table.from) return false;
    if (table.to && item.date > table.to) return false;
    if (table.evidence && item.evidence !== table.evidence) return false;
    if (table.severity && !(item.kind === "incident" && item.severity >= Number(table.severity))) return false;
    if (table.sector && item.sector !== table.sector) return false;
    if (table.ai && !item.ai_stated) return false;
    return true;
  };

  function buildTableTools() {
    const scroll = root.querySelector(".table-scroll");
    if (!scroll || $("#fl-table-tools")) return;
    const field = (label, control) => { const wrap = el("label", { class: "tt-field" }); wrap.append(el("span", { class: "tt-label" }, label), control); return wrap; };
    const select = (id, options) => { const s = el("select", { id, class: "tt-input" }); for (const [value, text] of options) s.append(el("option", { value }, text)); return s; };
    const dates = state.data.cases.map(c => c.date).sort();
    const tools = el("div", { id: "fl-table-tools", class: "table-tools", role: "search", "aria-label": "Filter and search the entries" });
    const q = el("input", { id: "tt-q", class: "tt-input tt-search", type: "search", placeholder: "Search: name, place, sector, source …", autocomplete: "off" });
    const from = el("input", { id: "tt-from", class: "tt-input", type: "date", min: dates[0], max: dates[dates.length - 1] });
    const to = el("input", { id: "tt-to", class: "tt-input", type: "date", min: dates[0], max: dates[dates.length - 1] });
    const evidence = select("tt-evidence", [["", "Any"], ...state.data.evidence_labels.map(e => [e.id, e.label])]);
    const severity = select("tt-severity", [["", "Any"], ["2", "2 and up"], ["3", "3 and up"], ["4", "4 only"]]);
    const sectors = [...new Set(state.data.cases.map(c => c.sector).filter(Boolean))].sort();
    const sector = select("tt-sector", [["", "Any"], ...sectors.map(s => [s, s.replace(/-/g, " ")])]);
    const pattern = select("tt-pattern", [["", "Any"], ...patternList().map(p => [p.id, `${p.code} ${p.label} (${patternCount(p.id)})`])]);
    pattern.value = table.pattern;
    const ai = el("input", { id: "tt-ai", type: "checkbox" });
    const aiWrap = el("label", { class: "tt-check" }); aiWrap.append(ai, el("span", {}, "AI use stated"));
    const size = select("tt-size", [["10", "10"], ["20", "20"], ["50", "50"]]); size.value = String(table.size);
    const reset = el("button", { type: "button", class: "btn", id: "tt-reset" }, "Reset");
    const quick = el("div", { class: "chips tt-quick", role: "group", "aria-label": "Time frame" });
    for (const [days, text] of [[7, "Last 7 days"], [14, "Last 14 days"], [30, "Last 30 days"], [0, "All dates"]]) quick.append(el("button", { type: "button", class: "chip", "data-days": String(days) }, text));
    tools.append(field("Search", q), field("From", from), field("To", to), quick, field("Evidence", evidence), field("Severity", severity), field("Sector", sector));
    if (patternList().length) tools.append(field("Pattern", pattern));
    tools.append(aiWrap, field("Per page", size), reset);
    scroll.before(tools);
    const pager = el("nav", { id: "fl-pager", class: "pager", "aria-label": "Pages of entries" });
    scroll.after(pager);

    const update = () => { table.q = q.value.trim(); table.from = from.value; table.to = to.value; table.evidence = evidence.value; table.severity = severity.value; table.sector = sector.value; table.pattern = pattern.value; table.ai = ai.checked; table.size = Number(size.value); table.page = 0; renderList(); writeUrl(); };
    for (const c of [from, to, evidence, severity, sector, pattern, ai, size]) c.addEventListener("change", update);
    let timer; q.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(update, 150); });
    quick.addEventListener("click", event => {
      const b = event.target.closest("[data-days]"); if (!b) return;
      const days = Number(b.dataset.days), last = dates[dates.length - 1];
      to.value = days ? last : ""; from.value = days ? new Date(parseDate(last) - (days - 1) * DAY).toISOString().slice(0, 10) : "";
      update();
    });
    reset.addEventListener("click", () => { q.value = ""; from.value = ""; to.value = ""; evidence.value = ""; severity.value = ""; sector.value = ""; pattern.value = ""; ai.checked = false; size.value = "20"; update(); });
    // Used by the "Show cases" control of a pattern card: clear the other table filters, then filter by that pattern.
    showPattern = id => { q.value = ""; from.value = ""; to.value = ""; evidence.value = ""; severity.value = ""; sector.value = ""; ai.checked = false; pattern.value = id; update(); };
    pager.addEventListener("click", event => {
      const b = event.target.closest("[data-page]"); if (!b || b.disabled) return;
      table.page = Number(b.dataset.page); renderList(); $("#fl-list-title").scrollIntoView({ block: "start" });
    });
  }

  function renderPager(total) {
    const pager = $("#fl-pager"); if (!pager) return;
    const pages = Math.max(1, Math.ceil(total / table.size));
    pager.replaceChildren();
    const first = total ? table.page * table.size + 1 : 0, last = Math.min(total, (table.page + 1) * table.size);
    pager.append(el("span", { class: "mono pager-info", "aria-live": "polite" }, `${first}–${last} of ${total}`));
    const btn = (page, text, label) => { const b = el("button", { type: "button", class: "btn", "data-page": String(page), "aria-label": label }, text); if (page < 0 || page >= pages || page === table.page) b.disabled = true; if (page === table.page && /^\d+$/.test(text)) b.setAttribute("aria-current", "page"); return b; };
    pager.append(btn(table.page - 1, "‹ Prev", "Previous page"));
    for (let p = 0; p < pages; p++) if (pages <= 7 || p === 0 || p === pages - 1 || Math.abs(p - table.page) <= 1) pager.append(btn(p, String(p + 1), `Page ${p + 1}`)); else if (Math.abs(p - table.page) === 2) pager.append(el("span", { class: "mono" }, "…"));
    pager.append(btn(table.page + 1, "Next ›", "Next page"));
  }

  function renderList() {
    const body = $("#fl-list tbody");
    body.replaceChildren();
    const inView = state.data.cases.filter(c => inTime(c) && matches(c));
    const all = inView.filter(tableMatch).sort((a, b) => b.date.localeCompare(a.date));
    const pages = Math.max(1, Math.ceil(all.length / table.size));
    if (table.page >= pages) table.page = pages - 1;
    const rows = all.slice(table.page * table.size, (table.page + 1) * table.size);
    if (!all.length) { const tr = el("tr"); tr.append(el("td", { colspan: "6", class: "muted" }, "No entries match these filters.")); body.append(tr); }
    for (const item of rows) {
      const tr = el("tr");
      tr.append(el("td", { class: "mono" }, item.date_label));
      const name = el("td");
      const button = el("button", { type: "button", "data-id": item.id }, item.title);
      name.append(button);
      tr.append(name, el("td", {}, item.place), el("td", {}, labelFor("kinds", item.kind)), el("td", {}, item.themes.map(id => themeById(id).number).join(", ") || "–"), el("td", {}, labelFor("evidence_labels", item.evidence)));
      body.append(tr);
    }
    $("#fl-list-count").textContent = all.length === inView.length ? `${all.length} entries` : `${all.length} of ${inView.length} entries`;
    renderPager(all.length);
  }

  // ------------------------------------------------------------ time journey
  function buildSteps() {
    const t = state.data.map.timeline;
    const start = parseDate(t.start);
    const last = Math.max(parseDate(state.data.map.last_updated), ...state.data.cases.map(c => parseDate(c.date)));
    state.steps = [];
    for (let ms = start; ms <= last; ms += t.step_days * DAY) state.steps.push(ms);
  }

  function series() {
    const counted = new Set(state.data.map.timeline.counted_sectors);
    const edition = state.data.editions.find(e => e.number === state.data.map.current_edition);
    const weekly = new Map(edition.weekly_counts.map(w => [parseDate(w.week_start), w.total]));
    let register = 0;
    return state.steps.map(ms => {
      const end = ms + 6 * DAY;
      const known = weekly.has(ms);
      if (known) register += weekly.get(ms);
      const registerToDate = register;
      const mapped = state.data.cases.filter(c => c.kind === "incident" && counted.has(c.sector) && parseDate(c.date) <= end).length;
      const defence = state.data.cases.filter(c => c.kind === "capability" && parseDate(c.date) <= end).length;
      return { ms, register: known ? register : null, registerToDate, mapped, defence };
    });
  }

  function renderJourney() {
    const s = series();
    const now = s[state.step];
    $("#fl-week").textContent = `Week of ${fmtDate(now.ms)} (${state.step + 1} of ${state.steps.length})`;
    $("#fl-stat-mapped").textContent = now.mapped;
    $("#fl-stat-register").textContent = now.register ?? `${now.registerToDate}*`;
    $("#fl-stat-register-note").textContent = now.register === null ? "* This week is counted in the next edition; total so far." : "";
    $("#fl-stat-defence").textContent = now.defence;
    const slider = $("#fl-slider");
    slider.value = state.step;
    slider.setAttribute("aria-valuetext", `Week of ${fmtDate(now.ms)}`);

    const chart = $("#fl-chart");
    chart.replaceChildren();
    const W = 640, H = 170, L = 34, B = 26, T = 12;
    const max = Math.max(5, ...s.map(p => p.register ?? 0), ...s.map(p => p.mapped));
    const xw = (W - L - 8) / s.length;
    const y = v => H - B - ((H - B - T) * v) / max;
    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-labelledby": "fl-chart-title" });
    const title = svgEl("title", { id: "fl-chart-title" });
    title.textContent = `Cumulative by week: ${s.map(p => `${fmtDate(p.ms)} register ${p.register ?? "not yet counted"}, mapped critical-infrastructure and government incidents ${p.mapped}`).join("; ")}.`;
    svg.append(title);
    for (const tick of [0, Math.round(max / 2), max]) {
      svg.append(svgEl("line", { x1: L, x2: W - 8, y1: y(tick), y2: y(tick), stroke: "#2a6a96", "stroke-width": 0.6 }));
      const label = svgEl("text", { x: L - 6, y: y(tick) + 3, "text-anchor": "end", class: "axis" });
      label.textContent = tick;
      svg.append(label);
    }
    s.forEach((p, i) => {
      const x = L + i * xw + xw * 0.18;
      const current = i === state.step;
      if (p.register !== null) {
        svg.append(svgEl("rect", { x, y: y(p.register), width: xw * 0.64, height: H - B - y(p.register), fill: current ? "#f8a86b" : "none", stroke: "#f8a86b", "stroke-width": 1.2, opacity: i > state.step ? 0.35 : 1 }));
        const v = svgEl("text", { x: x + xw * 0.32, y: y(p.register) - 4, "text-anchor": "middle", class: "axis" });
        v.textContent = p.register;
        svg.append(v);
      }
      const label = svgEl("text", { x: x + xw * 0.32, y: H - 8, "text-anchor": "middle", class: "axis", "font-weight": current ? "700" : "400" });
      label.textContent = new Date(p.ms).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
      svg.append(label);
    });
    const points = s.slice(0, state.step + 1).map((p, i) => `${L + i * xw + xw * 0.5},${y(p.mapped)}`).join(" ");
    svg.append(svgEl("polyline", { points, fill: "none", stroke: "#2ef0bf", "stroke-width": 2.4 }));
    s.slice(0, state.step + 1).forEach((p, i) => svg.append(svgEl("circle", { cx: L + i * xw + xw * 0.5, cy: y(p.mapped), r: 3.2, fill: "#2ef0bf" })));
    chart.append(svg);
  }

  function setStep(step) {
    state.step = Math.max(0, Math.min(state.steps.length - 1, step));
    renderAll();
  }

  function togglePlay() {
    const button = $("#fl-play");
    if (state.playing) {
      clearInterval(state.playing);
      state.playing = null;
      button.textContent = "▶ Play";
      button.setAttribute("aria-pressed", "false");
      return;
    }
    if (state.step >= state.steps.length - 1) setStep(0);
    button.textContent = "❚❚ Pause";
    button.setAttribute("aria-pressed", "true");
    const delay = matchMedia("(prefers-reduced-motion: reduce)").matches ? 2200 : 1300;
    state.playing = setInterval(() => {
      if (state.step >= state.steps.length - 1) return togglePlay();
      setStep(state.step + 1);
    }, delay);
  }

  // ----------------------------------------------------------- controls/URL
  function writeUrl() {
    const params = new URLSearchParams();
    if (state.theme !== "all") params.set("theme", state.theme);
    if (state.region !== "world") params.set("region", state.region);
    if (state.step !== state.steps.length - 1) params.set("week", String(state.step + 1));
    if (state.selected) params.set("case", state.selected);
    if (table.pattern) params.set("pattern", table.pattern);
    const query = params.toString();
    history.replaceState(null, "", query ? `?${query}` : location.pathname);
  }

  function readUrl() {
    const params = new URLSearchParams(location.search);
    const theme = params.get("theme");
    if (theme && state.data.themes.some(t => t.id === theme)) state.theme = theme;
    const region = params.get("region");
    if (region && REGIONS[region]) state.region = region;
    const week = Number.parseInt(params.get("week") || "", 10);
    state.step = Number.isInteger(week) && week >= 1 && week <= state.steps.length ? week - 1 : state.steps.length - 1;
    const id = params.get("case");
    if (id && state.data.cases.some(c => c.id === id)) state.selected = id;
    const pattern = params.get("pattern");
    if (pattern && patternList().some(p => p.id === pattern)) table.pattern = pattern;
  }

  // Section "Nine patterns to look out for" (outside the app root): live counts from the data, and "Show cases",
  // which shows all entries of a pattern in the table (all themes, kinds and weeks; other table filters cleared).
  function wirePatternCards() {
    for (const node of document.querySelectorAll("[data-pattern-count]")) {
      const n = patternCount(node.dataset.patternCount);
      node.textContent = `${n} ${n === 1 ? "entry" : "entries"} in this register`;
    }
    for (const link of document.querySelectorAll("[data-pattern-show]")) {
      const id = link.dataset.patternShow;
      const n = patternCount(id);
      link.hidden = n === 0;
      const none = link.parentElement?.querySelector("[data-pattern-none]");
      if (none) none.hidden = n !== 0;
      link.setAttribute("aria-label", `Show the ${n} ${n === 1 ? "entry" : "entries"} for ${patternList().find(p => p.id === id)?.label || id} in the table`);
      link.addEventListener("click", event => {
        if (!showPattern || !patternList().some(p => p.id === id)) return;   // fall back to the link (?pattern=…)
        event.preventDefault();
        state.theme = "all"; state.kinds = new Set(state.data.kinds.map(k => k.id)); state.step = state.steps.length - 1; state.selected = null;
        showPattern(id);
        renderAll();
        const title = $("#fl-list-title");
        title.setAttribute("tabindex", "-1");
        title.scrollIntoView({ block: "start" });
        title.focus({ preventScroll: true });
      });
    }
  }

  function renderControls() {
    root.querySelectorAll("[data-theme]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.theme === state.theme)));
    root.querySelectorAll("[data-kind]").forEach(b => b.setAttribute("aria-pressed", String(state.kinds.has(b.dataset.kind))));
    root.querySelectorAll("[data-region]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.region === state.region)));
  }

  function renderAll() {
    renderControls();
    renderMap();
    renderDetail();
    renderList();
    renderJourney();
    writeUrl();
  }

  function buildControls() {
    const themes = $("#fl-themes");
    const all = el("button", { type: "button", class: "chip", "data-theme": "all" }, "All themes");
    themes.append(all);
    for (const theme of state.data.themes) {
      const button = el("button", { type: "button", class: "chip", "data-theme": theme.id, "data-tone": theme.tone, title: theme.summary });
      button.append(el("span", { class: "num", "aria-hidden": "true" }, String(theme.number)), document.createTextNode(theme.label));
      themes.append(button);
    }
    const kinds = $("#fl-kinds");
    for (const kind of state.data.kinds) kinds.append(el("button", { type: "button", class: "chip", "data-kind": kind.id, title: kind.meaning }, kind.label));
    const regions = $("#fl-regions");
    for (const [id, region] of Object.entries(REGIONS)) regions.append(el("button", { type: "button", class: "btn", "data-region": id }, region.label));
    const slider = $("#fl-slider");
    slider.max = String(state.steps.length - 1);
    buildTableTools();

    root.addEventListener("click", event => {
      const target = event.target.closest("button, .marker");
      if (!target || !root.contains(target)) return;
      if (target.dataset.theme) { state.theme = target.dataset.theme; state.selected = null; }
      else if (target.dataset.kind) {
        if (state.kinds.has(target.dataset.kind) && state.kinds.size > 1) state.kinds.delete(target.dataset.kind); else state.kinds.add(target.dataset.kind);
      } else if (target.dataset.region) state.region = target.dataset.region;
      else if (target.id === "fl-play") return togglePlay();
      else if (target.dataset.id) { state.selected = state.selected === target.dataset.id ? null : target.dataset.id; }
      else return;
      renderAll();
      if (target.closest("#fl-list") && state.selected) $("#fl-detail").focus();
    });
    root.addEventListener("keydown", event => {
      const marker = event.target.closest?.(".marker");
      if (marker && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); marker.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
    });
    slider.addEventListener("input", () => setStep(Number(slider.value)));
  }

  // ------------------------------------------------------------------ start
  async function start() {
    const initialHash = location.hash;   // writeUrl() drops the hash
    const response = await fetch(root.dataset.src || "data/register.json", { credentials: "same-origin" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    state.data = await response.json();
    P = state.data.map.projection;
    MAP_H = Math.round((P.north - P.south) * (P.width / (P.east - P.west)) * 10) / 10;
    const base = svgEl("image", { href: root.dataset.basemap || "world-basemap.svg", x: 0, y: 0, width: P.width, height: MAP_H, preserveAspectRatio: "none" });
    map.append(base, markerLayer);
    buildSteps();
    readUrl();
    buildControls();
    wirePatternCards();
    root.classList.add("is-ready");
    renderAll();
    if (table.pattern && initialHash === "#fl-list-title") $("#fl-list-title").scrollIntoView({ block: "start" });
  }

  start().catch(error => {
    const status = $("#fl-status");
    status.hidden = false;
    status.textContent = `The map data could not be loaded (${error.message}). The case list below the map and the data file remain available.`;
  });
})();
