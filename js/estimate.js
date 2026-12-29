/* Free estimate form (free-estimate.html): one question per screen. Look: css/estimate.css.
   To change a question or its answers, edit STEPS. `v` is what lands in the leads sheet; `label` is what people see. */
(() => {
  "use strict";
  const root = document.querySelector("[data-fn]");
  if (!root) return;
  const $ = (s, r = root) => r.querySelector(s);
  const $$ = (s, r = root) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const { phone, phoneHref, business, rating } = root.dataset;
  const cities = JSON.parse(root.dataset.cities); // { "miami": "Miami", … }

  /* ---------- icons: 64 x 64 line drawings ---------- */
  const ic = (d) => `<svg viewBox="0 0 64 64" aria-hidden="true">${d}</svg>`;
  const unit = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" stroke-width="${2.6 / s}"><rect x="0" y="0" width="40" height="38" rx="4"/><circle cx="20" cy="18" r="12"/><path d="M20 18c-1-5 1-8 5-9M20 18c5-1 8 1 9 5M20 18c1 5-1 8-5 9M20 18c-5 1-8-1-9-5M6 38v4M34 38v4"/></g>`;
  const vent = (x, y, w, h, n) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5"/>` + Array.from({ length: n }, (_, i) => `<path d="M${x + 5} ${y + ((i + 1) * h) / (n + 1)}h${w - 10}"/>`).join("");
  const ask = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/><path d="M${x - r * .32} ${y - r * .2}a${r * .34} ${r * .34} 0 1 1 ${r * .5} ${r * .3}q${-r * .18} ${r * .12} ${-r * .18} ${r * .34}M${x} ${y + r * .55}v.1"/>`;
  const ICON = {
    ducts: ic('<path d="M6 15h29a14 14 0 0 1 14 14v27M6 35h19a4 4 0 0 1 4 4v17"/><path d="M6 11v28M25 56h28M16 15v20M27 15v20M43 18 28 36M49 44H29"/>'),
    ventClean: ic(vent(7, 20, 38, 34, 4) + '<path d="M50 6l2.200 6.300 6.300 2.200-6.300 2.200L50 23l-2.200-6.300-6.300-2.200 6.300-2.200zM56 30v6M53 33h6"/>'),
    dryer: ic('<rect x="8" y="9" width="35" height="46" rx="4"/><path d="M8 20h35M14 14.500h6M36 14.500h1"/><circle cx="25.500" cy="37" r="11"/><path d="M19 38c3-4 5 3 8 0s3-2 5-1M43 44h5a6 6 0 0 0 6-6V22M49 22h10M50 16h8M52 10h4"/>'),
    hvac: ic(unit(10, 9, 1.1)),
    coil: ic('<path d="M10 12h40a6 6 0 0 1 0 12H14a6 6 0 0 0 0 12h36a6 6 0 0 1 0 12H10"/><path d="M20 8v44M32 8v44M44 8v44" stroke-width="1.8"/>'),
    blower: ic('<circle cx="29" cy="34" r="21"/><path d="M29 13h27v14h-7"/><circle cx="29" cy="34" r="4"/><path d="M29 30c-1-6 2-9 7-10M33 34c6-1 9 2 10 7M29 38c1 6-2 9-7 10M25 34c-6 1-9-2-10-7"/>'),
    spray: ic('<path d="M22 26h18v6l5 7v14a4 4 0 0 1-4 4H21a4 4 0 0 1-4-4V39l5-7zM25 26v-8h12v8M20 10h19l-2 8H25l-3-2zM22 16l-5 6M17 43h28"/><path d="M47 9h.1M53 6h.1M53 12h.1M59 9h.1M59 3h.1M59 15h.1" stroke-width="3.600"/>'),
    ask: ic(ask(32, 32, 22)),
    house: ic('<path d="M7 31 32 10l25 21M14 26v28h36V26M27 54V39h10v15"/>'),
    town: ic('<path d="M4 29 14 18l10 11M24 29l10-11 10 11M44 29l8-9 8 9M4 29v25h56V29M24 29v25M44 29v25M11 54V43h6v11M31 54V43h6v11M49 54V43h6v11"/>'),
    condo: ic('<path d="M14 55V9h36v46M8 55h48M28 55V44h8v11"/><path d="M23 18h4M37 18h4M23 26h4M37 26h4M23 34h4M37 34h4"/>'),
    shop: ic('<path d="M11 31v23h42V31M8 24l5-13h38l5 13zM8 24a6 6 0 0 0 12 0 6 6 0 0 0 12 0 6 6 0 0 0 12 0 6 6 0 0 0 12 0M18 54V39h11v15M36 39h10v8H36z"/>'),
    factory: ic('<path d="M7 55V30l14 9v-9l14 9v-9l13 9V10h8v45zM17 47h4M29 47h4M41 47h4"/>'),
    ac1: ic(unit(12, 11, 1)),
    ac2: ic(unit(3, 19, .68) + unit(34, 19, .68)),
    ac3: ic(unit(19.500, 5, .6) + unit(5, 34, .6) + unit(34, 34, .6)),
    acMore: ic(unit(6, 7, .92) + '<circle cx="48" cy="46" r="13" fill="var(--red)"/>' + ask(48, 46, 12)),
    v1: ic(vent(14, 16, 36, 32, 4)),
    v2: ic(vent(5, 20, 25, 24, 3) + vent(34, 20, 25, 24, 3)),
    v4: ic([[8, 9], [35, 9], [8, 34], [35, 34]].map(([x, y]) => vent(x, y, 21, 20, 2)).join("")),
    v6: ic([14, 35].flatMap((y) => [6, 25, 44].map((x) => vent(x, y, 14, 15, 1))).join("")),
    v9: ic([6, 25, 44].flatMap((y) => [6, 25, 44].map((x) => vent(x, y, 14, 14, 1))).join("")),
    asap: ic('<path d="M36 5 13 36h16l-3 23 24-33H33z"/>'),
    week: ic('<rect x="8" y="13" width="48" height="43" rx="5"/><path d="M8 26h48M20 7v11M44 7v11M22 41l7 7 13-14"/>'),
    weeks: ic('<rect x="6" y="13" width="42" height="40" rx="5"/><path d="M6 25h42M17 7v11M37 7v11M15 34h5M15 43h5M27 34h4"/><circle cx="46" cy="46" r="13" fill="var(--red)"/><path d="M46 38v8l5 4"/>'),
    quote: ic('<path d="M14 7h25l12 12v38H14zM39 7v12h12M23 31h19M23 40h19M23 49h10"/>'),
  };

  /* ---------- the questions ---------- */
  const STEPS = [
    { id: "services", kind: "cards", multi: true, eight: true, q: "Select a <em>service</em>", help: "Takes about a minute.", note: "Choose all that apply", opts: [
      { v: "Air ducts", art: "ducts" }, { v: "Vent deep cleaning", art: "ventClean" }, { v: "Dryer vent", art: "dryer" }, { v: "HVAC system", art: "hvac" },
      { v: "Coil", art: "coil" }, { v: "Blower", art: "blower" }, { v: "Sanitizing / mold", label: "Sanitizing", art: "spray" }, { v: "Not sure", art: "ask" }] },
    { id: "property", kind: "list", q: "Property <em>type</em>", help: "Where will we be working?", opts: [
      { v: "House", art: "house" }, { v: "Townhouse", art: "town" }, { v: "Condo / apartment", art: "condo" }, { v: "Business", art: "shop" }, { v: "Industrial", art: "factory" }] },
    { id: "systems", kind: "cards", q: "AC <em>system</em>", help: "How many AC systems do you have?", opts: [
      { v: "1", art: "ac1" }, { v: "2", art: "ac2" }, { v: "3", art: "ac3" }, { v: "More / not sure", art: "acMore" }] },
    { id: "vents", kind: "list", q: "About how many <em>vents?</em>", help: "Your best guess is fine.", opts: [
      { v: "Under 10", art: "v1" }, { v: "10–15", art: "v2" }, { v: "16–20", art: "v4" }, { v: "21–25", art: "v6" }, { v: "More than 25", art: "v9" }] },
    { id: "place", kind: "place", q: "Where is <em>the property?</em>", help: "So we know where to send the technician." },
    { id: "timing", kind: "cards", q: "When would you <em>like it done?</em>", opts: [
      { v: "As soon as possible", art: "asap" }, { v: "This week", art: "week" }, { v: "In the next 2 weeks", label: "Next 2 weeks", art: "weeks" }, { v: "Just want an estimate", art: "quote" }] },
    { id: "contact", kind: "contact", q: "How do we <em>reach you?</em>" },
  ];
  const LAST = STEPS.length - 1;

  /* ---------- answers, kept in this tab so a reload doesn't lose them ---------- */
  const KEY = "dr-estimate";
  let A = {};
  try { A = JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch { /* start fresh */ }
  if (!Array.isArray(A.services)) A.services = [];
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(A)); } catch { /* storage blocked: still works */ } };

  // The page they came from: used for Close, for the lead's source, and to fill in the city
  let from = null;
  try { const u = new URL(document.referrer); if (u.origin === location.origin && !/free-estimate/.test(u.pathname)) from = u; } catch { /* came straight here */ }
  if (from) {
    A.from = from.pathname + from.hash;
    const city = cities[from.pathname.split("/").pop().replace(/\.html$/, "")];
    if (city) A.city = city;
  }
  if (A.from) $("[data-close]").href = A.from;
  const query = new URLSearchParams(location.search);
  if (/^\d{5}$/.test(query.get("zip") || "")) {
    A.zip = query.get("zip");
    query.delete("zip");
    history.replaceState(history.state, "", location.pathname + (query.size ? `?${query}` : ""));
  }
  save();

  /* ---------- checks ---------- */
  const digits = (s) => String(s || "").replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  const RULES = {
    zip: [(v) => /^\d{5}$/.test(v || ""), "Enter a 5-digit ZIP code."],
    city: [(v) => !!v, "Choose your city."],
    name: [(v) => (v || "").length >= 2, "Enter your name."],
    email: [(v) => /^[a-z0-9._%+'-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(v || ""), "Enter a valid email so we can send your confirmation."],
    phone: [(v) => digits(v).length === 10, "Enter your 10-digit phone number."],
    consent: [(v) => !!v, "Check the box so we can contact you about your estimate."],
  };
  const FIELDS = { place: ["zip", "city"], contact: ["name", "email", "phone", "consent"] };
  const firstBad = (st) => (FIELDS[st.kind] || []).find((k) => !RULES[k][0](A[k]));
  const valid = (st) => (FIELDS[st.kind] ? !firstBad(st) : st.multi ? A[st.id].length > 0 : st.opts.some((o) => o.v === A[st.id]));

  /* ---------- screens ---------- */
  const stage = $(".fn-stage"), bar = $(".fn-bar"), hint = $(".fn-hint"), next = $("[data-next]"), backs = $$("[data-back]"), count = $(".fn-count");
  const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>';
  $(".fn-prog").innerHTML = STEPS.map(() => "<i></i>").join("");
  let idx = 0, cur = null, sending = false;

  const input = (name, label, attrs) => `<label>${label}<input name="${name}" value="${esc(A[name] || "")}" required ${attrs}></label>`;
  const body = (st) => {
    if (st.opts) {
      return `<div class="${st.kind === "list" ? "fn-list" : `fn-cards${st.eight ? " c8" : ""}`}" role="group" aria-labelledby="fn-q-${st.id}">${st.opts.map((o) => {
        const on = st.multi ? A[st.id].includes(o.v) : A[st.id] === o.v;
        return `<button type="button" class="opt${on ? " on" : ""}" data-v="${esc(o.v)}" aria-pressed="${on}"><span class="opt-art">${ICON[o.art]}</span><span class="opt-lab">${esc(o.label || o.v)}</span><span class="check${st.multi ? " box" : ""}" aria-hidden="true"></span></button>`;
      }).join("")}</div>`;
    }
    if (st.kind === "place") {
      const names = [...Object.values(cities), "Other South Florida city"];
      return `<div class="fn-field"><div class="fn-two">
        ${input("zip", "ZIP code", 'inputmode="numeric" autocomplete="postal-code" maxlength="5"')}
        <label>City<select name="city" required><option value="">Please select</option>${names.map((n) => `<option${n === A.city ? " selected" : ""}>${esc(n)}</option>`).join("")}</select></label>
      </div></div>`;
    }
    return `<div class="fn-field">
      ${input("name", "Full name", 'autocomplete="name"')}
      <div class="fn-two stack">
        ${input("email", "Email", 'type="email" inputmode="email" autocomplete="email"')}
        ${input("phone", "Phone", 'type="tel" inputmode="tel" autocomplete="tel"')}
      </div>
      <label><span>Anything we should know? <small>(optional)</small></span><textarea name="notes" rows="2" placeholder="Pets, allergies, gate code, best time to call…">${esc(A.notes || "")}</textarea></label>
      <label class="fn-consent"><input type="checkbox" name="consent" required${A.consent ? " checked" : ""}><span>I agree that ${esc(business)} may contact me by call or text about my estimate. Message and data rates may apply. Reply STOP to opt out.</span></label>
    </div>`;
  };

  const doneScreen = () => {
    const rows = [["Service", A.services.map((v) => STEPS[0].opts.find((o) => o.v === v)?.label || v).join(", ")], ["Property", A.property], ["AC systems", A.systems], ["Vents", A.vents],
      ["Where", [A.city, A.zip].filter(Boolean).join(", ")], ["When", A.timing], ["Name", A.name], ["Email", A.email], ["Phone", A.phone]];
    return `<div class="fn-in fn-done"><div class="fn-check" aria-hidden="true"></div><h2 id="fn-q-done" tabindex="-1">Request sent</h2>
      <p class="fn-help">Thanks! We'll reach out shortly to schedule your free estimate.</p>
      <dl class="fn-sum">${rows.filter(([, v]) => v).map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
      <div class="fn-btns"><a class="fn-btn line" href="tel:${phoneHref}">Call ${esc(phone)}</a><a class="fn-btn" href="${esc($("[data-close]").getAttribute("href"))}">Back to the site</a></div></div>`;
  };

  const updateBar = () => {
    const st = STEPS[idx];
    bar.hidden = !st;
    if (!st) return;
    hint.textContent = "";
    next.classList.toggle("off", sending || !valid(st));
    next.innerHTML = sending ? "Sending…" : (idx === LAST ? "Request my free estimate" : "Continue") + ARROW;
  };

  const show = (to, dir = to < idx ? -1 : 1) => {
    const old = cur, st = STEPS[to];
    idx = to;
    cur = document.createElement("section");
    cur.className = `fn-step${st?.kind === "cards" ? " fit" : ""}`;
    cur.setAttribute("aria-labelledby", `fn-q-${st ? st.id : "done"}`);
    cur.innerHTML = !st ? doneScreen() : `<div class="fn-in"><h2 id="fn-q-${st.id}" tabindex="-1">${st.q}</h2>${st.help ? `<p class="fn-help">${st.help}</p>` : ""}${st.note ? `<p class="fn-pick">${st.note}</p>` : ""}${body(st)}
      ${rating ? `<p class="fn-proof"><span aria-hidden="true">★★★★★</span> <b>${esc(rating)}</b> from Google reviews</p>` : ""}</div>`;
    if (st) wire(cur, st);
    if (old && !calm) cur.classList.add(dir > 0 ? "from-right" : "from-left");
    stage.append(cur);
    if (old) {
      void cur.offsetWidth; // start the slide from the side
      cur.classList.remove("from-right", "from-left");
      old.classList.add(dir > 0 ? "leave-left" : "leave-right");
      old.inert = true;
      setTimeout(() => old.remove(), calm ? 0 : 520);
    }
    $$(".fn-prog i").forEach((bit, k) => bit.classList.toggle("done", k <= to));
    count.textContent = st ? `${to + 1} of ${STEPS.length}` : "";
    backs[0].disabled = !st || to === 0;
    backs[1].hidden = to === 0;
    updateBar();
    if (old) {
      const field = window.matchMedia("(hover: hover)").matches && FIELDS[st?.kind] && $("input, select", cur);
      setTimeout(() => (field || $("h2", cur)).focus({ preventScroll: true }), calm ? 0 : 60);
    }
  };

  // Every question is a browser-history entry, so a phone's Back button goes to the previous question
  const forward = () => { const to = idx + 1; history.pushState({ step: to }, ""); show(to); };
  // …but never past a question that hasn't been answered
  const allowed = (step) => { const open = STEPS.findIndex((st) => !valid(st)); return Math.min(step || 0, open < 0 ? LAST : open); };
  window.addEventListener("popstate", (e) => { if (idx <= LAST && !sending) show(allowed(e.state?.step)); });

  const wire = (el, st) => {
    $$(".opt", el).forEach((b) => b.addEventListener("click", () => {
      const v = b.dataset.v;
      if (st.multi) A[st.id] = A[st.id].includes(v) ? A[st.id].filter((x) => x !== v) : [...A[st.id], v];
      else A[st.id] = v;
      $$(".opt", el).forEach((x) => {
        const on = st.multi ? A[st.id].includes(x.dataset.v) : x === b;
        x.classList.toggle("on", on);
        x.setAttribute("aria-pressed", String(on));
      });
      save(); updateBar();
      // one tap answers it: move on once the card has visibly been picked
      if (!st.multi) { clearTimeout(el.timer); el.timer = setTimeout(() => { if (cur === el) forward(); }, calm ? 150 : 380); }
    }));
    el.addEventListener("input", (e) => {
      const f = e.target;
      if (f.name === "zip") f.value = f.value.replace(/\D/g, "").slice(0, 5);
      A[f.name] = f.type === "checkbox" ? f.checked : f.value.trim();
      f.removeAttribute("aria-invalid");
      save(); updateBar();
    });
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.tagName === "INPUT") { e.preventDefault(); advance(); } });
  };

  const advance = () => {
    const st = STEPS[idx];
    if (!st || sending) return;
    if (!valid(st)) {
      const bad = firstBad(st);
      hint.textContent = bad ? RULES[bad][1] : st.multi ? "Choose at least one to continue." : "Tap an answer to continue.";
      if (bad) { const f = $(`[name="${bad}"]`, cur); f.setAttribute("aria-invalid", "true"); f.focus(); }
      bar.classList.remove("nudge"); void bar.offsetWidth; bar.classList.add("nudge");
      return;
    }
    if (idx === LAST) send(); else { clearTimeout(cur.timer); forward(); }
  };
  next.addEventListener("click", advance);
  backs.forEach((b) => b.addEventListener("click", () => { if (idx > 0 && !sending) { clearTimeout(cur.timer); history.back(); } }));

  /* ---------- send: same fields as always, so the leads sheet doesn't change ---------- */
  const send = async () => {
    let ads = {};
    try { ads = JSON.parse(sessionStorage.getItem("dr-ads")) || {}; } catch { /* none */ }
    const data = {
      services: A.services.join(", "), property: A.property, ac_systems: A.systems, vents: A.vents, zip: A.zip, city: A.city, timing: A.timing,
      name: A.name, phone: A.phone, email: A.email, notes: A.notes || "", sms_consent: "yes",
      tags: ["website lead", `city: ${A.city}`].join(", "), // for routing in GoHighLevel / Sheets
      source_page: (A.from || location.pathname).split("#")[0].split("/").pop() || "index.html",
      submitted_at: new Date().toISOString(),
      ...ads,
    };
    sending = true; updateBar();
    let received = false;
    try {
      const endpoint = window.DR_CONFIG?.formEndpoint;
      if (endpoint) {
        // The Google Sheets script answers {"ok":true} only after the request is saved. Anything else counts as not received.
        const res = await fetch(endpoint, { method: "POST", body: new URLSearchParams(data) });
        const reply = res.ok ? await res.json().catch(() => null) : null;
        if (reply?.ok !== true) throw new Error("not received");
        received = true;
      } else console.info("[D&R] No form endpoint set in js/config.js. This is what would be sent:", data);
    } catch {
      sending = false; updateBar();
      hint.innerHTML = `Your request didn't send. Check your connection and try again, or call <a href="tel:${phoneHref}">${esc(phone)}</a>.`;
      return;
    }
    sending = false;
    show(STEPS.length, 1);
    try { sessionStorage.removeItem(KEY); } catch { /* nothing saved */ }
    if (!received) return;
    window.DR_CONFIRM?.(data); // confirmation email to the customer
    // Google Analytics and Ads: one lead, only when the sheet confirmed it. No form details are sent with it.
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead");
      if (window.DR_ADS?.lead) window.gtag("event", "conversion", { send_to: window.DR_ADS.lead });
    }
  };

  // iPhone keyboards cover the page instead of shrinking it: lift the buttons just above them
  const vv = window.visualViewport;
  const lift = () => {
    bar.style.transform = "";
    const over = bar.getBoundingClientRect().bottom - (vv.offsetTop + vv.height);
    if (over > 0 && window.innerHeight - vv.height > 80) bar.style.transform = `translateY(${-over}px)`;
  };
  if (vv) ["resize", "scroll"].forEach((t) => vv.addEventListener(t, lift));

  show(allowed(history.state?.step)); // after a reload, back to the question they were on
})();
