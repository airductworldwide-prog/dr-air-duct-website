(() => {
  "use strict";

  /* ---------- Menu on computers: the list of cities under Locations ---------- */
  const nav = document.getElementById("site-nav");
  if (nav) {
    const drop = nav.querySelector(".nav__drop-btn");
    const isOpen = () => drop.getAttribute("aria-expanded") === "true";
    const setDrop = (open) => drop.setAttribute("aria-expanded", String(open));
    drop.addEventListener("click", () => setDrop(!isOpen()));
    document.addEventListener("click", (e) => { if (!e.target.closest(".nav__drop") || e.target.closest(".nav__menu a")) setDrop(false); });
    nav.addEventListener("focusout", (e) => { if (e.relatedTarget && !e.relatedTarget.closest(".nav__drop")) setDrop(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) { setDrop(false); drop.focus(); } });
  }

  /* ---------- Menu on phones and tablets: a card that opens under the header ---------- */
  const dd = document.querySelector("[data-dd]");
  if (dd) {
    const trigger = dd.querySelector("[data-dd-trigger]"), panel = dd.querySelector("[data-dd-panel]"), cities = dd.querySelector("[data-dd-cities]");
    // labels are doubled so the second copy can roll in on hover
    dd.querySelectorAll("[data-dd-roll]").forEach((el) => {
      const label = document.createElement("span");
      label.textContent = el.textContent;
      const copy = label.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      const roll = document.createElement("span");
      roll.className = "dd-roll";
      roll.append(label, copy);
      el.className = "dd-window";
      el.replaceChildren(roll);
    });
    const setOpen = (open) => {
      dd.toggleAttribute("data-open", open);
      trigger.setAttribute("aria-expanded", String(open));
      trigger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      panel.inert = !open;
      if (!open) { dd.scrollTop = 0; cities.setAttribute("aria-expanded", "false"); }
    };
    trigger.addEventListener("click", () => setOpen(!dd.hasAttribute("data-open")));
    cities.addEventListener("click", () => cities.setAttribute("aria-expanded", String(cities.getAttribute("aria-expanded") !== "true")));
    dd.querySelector("[data-dd-backdrop]").addEventListener("click", () => setOpen(false));
    dd.querySelectorAll("[data-dd-link]").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && dd.hasAttribute("data-open")) { setOpen(false); trigger.focus(); } });
    window.matchMedia("(min-width: 1024px)").addEventListener("change", () => setOpen(false));
  }

  /* ---------- Footer: the panel rises into place, and the Google reviews take turns ---------- */
  const foot = document.querySelector("[data-foot]");
  if (foot && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const panel = foot.querySelector("[data-foot-panel]");
    let frame = 0;
    const rise = () => {
      frame = 0;
      const r = foot.getBoundingClientRect(), h = panel.offsetHeight;
      // 0 when the footer's top enters the screen, 1 when all of it is showing (a tall footer: once it fills the screen)
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / Math.max(1, Math.min(r.height, window.innerHeight))));
      const rest = (1 - p) ** 3;
      panel.style.transform = rest ? `translate3d(0, ${(h * 0.35 * rest).toFixed(1)}px, 0) scale(${(1 - 0.04 * rest).toFixed(4)})` : "";
    };
    const queue = () => { frame ||= requestAnimationFrame(rise); };
    rise();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);

    const quotes = [...foot.querySelectorAll("[data-foot-quotes] figure")];
    let at = Math.floor(Math.random() * quotes.length);
    const showQuote = () => quotes.forEach((q, i) => q.classList.toggle("is-on", i === at));
    showQuote();
    if (quotes.length > 1) setInterval(() => { at = (at + 1) % quotes.length; showQuote(); }, 6000);
  }

  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Before / after sliders ---------- */
  document.querySelectorAll(".ba__frame").forEach((frame) => {
    const range = frame.querySelector(".ba__range");
    const set = () => frame.style.setProperty("--pos", `${range.value}%`);
    range.addEventListener("input", set);
    set();
  });

  /* ---------- Job application form (careers.html) ---------- */
  const apply = document.getElementById("apply");
  if (apply) {
    const btn = apply.querySelector("[data-submit]");
    const fields = apply.querySelector(".apply__fields");
    const aDone = apply.querySelector(".quote__done");
    const aFail = apply.querySelector(".quote__fail");
    const err = (el, id, msg) => {
      const box = apply.querySelector("#" + id);
      if (box) box.textContent = msg;
      if (el) el.setAttribute("aria-invalid", msg ? "true" : "false");
      return !msg;
    };
    const val = (n) => (apply.querySelector(`[name="${n}"]`)?.value || "").trim();
    const checks = [
      ["a-name", "err-a-name", () => (val("name").length > 1 ? "" : "Enter your name.")],
      ["a-phone", "err-a-phone", () => (val("phone").replace(/\D/g, "").length >= 10 ? "" : "Enter a 10-digit phone number.")],
      ["a-email", "err-a-email", () => (!val("email") || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val("email")) ? "" : "Check your email address.")],
      ["a-city", "err-a-city", () => (val("city") ? "" : "Enter the city you live in.")],
      [null, "err-a-role", () => (apply.querySelector('[name="role"]:checked') ? "" : "Choose what you're applying for.")],
      ["a-exp", "err-a-exp", () => (val("experience") ? "" : "Choose your experience.")],
      [null, "err-a-consent", () => (apply.querySelector('[name="consent"]').checked ? "" : "Please agree so we can contact you.")],
    ];
    apply.addEventListener("submit", async (e) => {
      e.preventDefault();
      let first = null;
      for (const [id, errId, rule] of checks) {
        const el = id ? apply.querySelector("#" + id) : errId === "err-a-role" ? apply.querySelector('[data-group="role"]') : apply.querySelector('[name="consent"]');
        if (!err(el, errId, rule()) && !first) first = el.matches("[data-group]") ? el.querySelector("input") : el;
      }
      if (first) return first.focus();
      const fd = new FormData(apply);
      const data = {
        form: "application",
        name: val("name"), phone: val("phone"), email: val("email"), city: val("city"),
        role: fd.get("role") || "", experience: val("experience"), license: val("license"),
        availability: fd.getAll("availability").join(", "), has: fd.getAll("has").join(", "),
        about: val("about"), contact_consent: "yes",
        tags: "job application", source_page: "careers.html", submitted_at: new Date().toISOString(),
      };
      aFail.hidden = true; btn.disabled = true; btn.setAttribute("aria-busy", "true"); btn.textContent = "Sending…";
      const endpoint = (window.DR_CONFIG && window.DR_CONFIG.formEndpoint) || "";
      try {
        if (endpoint) await fetch(endpoint, { method: "POST", mode: "no-cors", body: new URLSearchParams(data) });
        else console.info("[D&R] No form endpoint set. This is what would be sent:", data);
        fields.hidden = true; apply.classList.add("is-done"); aDone.hidden = false; aDone.focus();
      } catch (_) {
        aFail.textContent = "Your application didn't send. Check your connection and try again.";
        aFail.hidden = false; btn.disabled = false; btn.removeAttribute("aria-busy"); btn.textContent = "Send my application";
      }
    });
  }

  /* ---------- Ad tags: remembered for this visit, because the estimate form is on its own page ---------- */
  try {
    const ads = {}, query = new URLSearchParams(location.search);
    ["utm_source", "utm_medium", "utm_campaign", "gclid"].forEach((k) => { if (query.get(k)) ads[k] = query.get(k); });
    if (Object.keys(ads).length) sessionStorage.setItem("dr-ads", JSON.stringify(ads));
  } catch { /* storage blocked */ }
})();

/* ---------- Videos page: playing one video pauses the others ---------- */
document.addEventListener("play", (e) => {
  if (e.target.tagName !== "VIDEO") return;
  document.querySelectorAll("video").forEach((v) => { if (v !== e.target && !v.paused) v.pause(); });
}, true);

/* ---------- Buttons on touch screens ----------
   A finger can't hover, so the arrow square sweeps across the button when it is pressed,
   and once by itself after the button appears (drSweep, also used by js/hero.js). */
(() => {
  const unlight = (b) => b.classList.remove("is-lit", "is-pressed");
  document.addEventListener("pointerdown", (e) => {
    const b = e.pointerType !== "mouse" && e.target.closest?.(".btn");
    if (!b) return;
    clearTimeout(b.sweep);
    b.classList.add("is-lit", "is-pressed");
    const done = (end) => {
      if (end.pointerId !== e.pointerId) return;
      ["pointerup", "pointercancel"].forEach((t) => document.removeEventListener(t, done));
      b.sweep = setTimeout(() => unlight(b), end.type === "pointerup" ? 600 : 0); // a cancel means the finger is scrolling
    };
    ["pointerup", "pointercancel"].forEach((t) => document.addEventListener(t, done));
  });
  // coming back with the browser's back button: no button left lit
  window.addEventListener("pageshow", () => document.querySelectorAll(".btn.is-lit").forEach(unlight));

  const touch = window.matchMedia("(hover: none)"), calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  window.drSweep = (b, wait = 1300) => {
    if (!touch.matches || calm.matches) return;
    clearTimeout(b.sweep);
    b.sweep = setTimeout(() => { b.classList.add("is-lit"); b.sweep = setTimeout(() => unlight(b), 950); }, wait);
  };
})();

/* ---------- Scroll animations ----------
   Headlines slide up word by word, content fades up as it scrolls into view (staggered),
   and big media eases from slightly smaller to full size as you scroll toward it. */
(() => {
  window.__drMotion = true;
  const root = document.documentElement;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    root.classList.add("motion-off");
    return;
  }

  // 1) Headlines: wrap each word so it can slide up from behind a mask.
  const HEADINGS = ".hero h1, .page-hero h1, .section__head h2, .reviews__head h2, .about__copy h2, .story__head h2, .area h2, .faq h2, .hiring h2, .closing h2, .clips__cta p";
  document.querySelectorAll(HEADINGS).forEach((h) => {
    h.setAttribute("aria-label", h.textContent.replace(/\s+/g, " ").trim());
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const parts = n.textContent.split(/( +|\n+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((part) => {
            if (!part) return;
            if (/^( +|\n+)$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span");
            w.className = "w";
            w.setAttribute("aria-hidden", "true");
            const inner = document.createElement("span");
            inner.style.setProperty("--i", i++);
            inner.textContent = part;
            w.appendChild(inner);
            frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains("nav__badge")) walk(n);
      });
    };
    walk(h);
    h.setAttribute("data-words", "");
  });

  // 2) Content that fades up. Items in the same group get a small stagger.
  const RISE = [
    ".eyebrow", ".lede", ".hero__tag", ".hero__body", ".hero__steps-title", ".hero__steps li", "#quote",
    ".estimate-note", ".svc-list li", ".about__copy > p", ".about__points li",
    ".owner-cards li", ".hiring__text > *", ".hiring__cta",
    ".reviews__source", ".area__cities li", ".area__more",
    ".faq__list details", ".closing__row > *",
    ".story__copy > p", ".founder", ".commitments li", ".role", ".roles__points li", ".apply",
    ".clip", ".work-video", ".work-photo", ".ba", ".crumbs",
  ].join(",");
  const rise = [...document.querySelectorAll(RISE)].filter((el) => !el.closest("[data-rise]") && !el.hasAttribute("data-words"));
  rise.forEach((el) => {
    const sibs = [...el.parentElement.children].filter((c) => c.matches(RISE));
    const idx = Math.max(0, sibs.indexOf(el));
    el.style.setProperty("--d", `${Math.min(idx, 6) * 80}ms`);
    el.setAttribute("data-rise", "");
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add("in");
      io.unobserve(el);
      // once revealed, drop the delay so hover effects respond instantly
      setTimeout(() => el.style.removeProperty("--d"), 1600);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  document.querySelectorAll("[data-rise], [data-words]").forEach((el) => io.observe(el));

  // Buttons: link buttons pop in once. Form buttons, the menu and the hero (js/hero.js) are left out.
  const pops = [...document.querySelectorAll("a.btn")].filter((b) => !b.closest(".site-header, .hx, form"));
  const popIo = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    popIo.unobserve(e.target);
    e.target.classList.replace("btn-wait", "btn-in");
    window.drSweep(e.target);
  }), { rootMargin: "0px 0px -10% 0px" });
  pops.forEach((b) => { b.classList.add("btn-wait"); popIo.observe(b); });

  // Buttons lean 15% toward the mouse, 10px at most so wide ones stay inside their card.
  const lean = (d) => Math.max(-10, Math.min(10, d * 0.15));
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".btn").forEach((b) => {
      let x = 0, y = 0, tx = 0, ty = 0, frame = 0;
      const step = () => {
        x += (tx - x) * 0.2; y += (ty - y) * 0.2;
        const rest = !tx && !ty && Math.abs(x) + Math.abs(y) < 0.1;
        b.style.translate = rest ? "" : `${x.toFixed(2)}px ${y.toFixed(2)}px`;
        const settled = rest || Math.abs(tx - x) + Math.abs(ty - y) < 0.1;
        if (rest) x = y = 0;
        frame = settled ? 0 : requestAnimationFrame(step);
      };
      const go = () => { frame ||= requestAnimationFrame(step); };
      b.addEventListener("mousemove", (e) => {
        const r = b.getBoundingClientRect();
        tx = lean(e.clientX - (r.left - x) - r.width / 2); // measured from its resting place, so it can't chase the mouse
        ty = lean(e.clientY - (r.top - y) - r.height / 2);
        go();
      });
      b.addEventListener("mouseleave", () => { tx = ty = 0; go(); });
    });
  }

  // 3) Big media grows from 94% to full size as it moves up the screen.
  const GROW = ".area__map, .hiring__box, .page-hero + section .video-grid";
  const grow = [...document.querySelectorAll(GROW)];
  grow.forEach((el) => el.setAttribute("data-grow", ""));
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    grow.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
      el.style.setProperty("--g", (0.94 + 0.06 * p).toFixed(4));
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();


/* Phone taps: every tel: link on the site (header, mobile bar, footer, buttons).
   GA4 gets "phone_call_click"; Google Ads gets its call conversion when a label is set in data.mjs. */
document.addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest('a[href^="tel:"]');
  if (!a || typeof window.gtag !== "function") return;
  window.gtag("event", "phone_call_click");
  if (window.DR_ADS && window.DR_ADS.call) window.gtag("event", "conversion", { send_to: window.DR_ADS.call });
});
