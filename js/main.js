(() => {
  "use strict";

  /* ---------- Full-screen menu ---------- */
  const menuBtn = document.querySelector("[data-sm-toggle]");
  if (menuBtn) {
    const head = document.querySelector("[data-sm-header]");
    const overlay = document.querySelector("[data-sm-overlay]");
    const panel = overlay.querySelector("[data-sm-panel]");
    const citiesBtn = overlay.querySelector("[data-sm-cities-open]");
    const backBtn = overlay.querySelector("[data-sm-cities-close]");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reveals = []; // { units: letters, delay: ms }
    let playing = [], open = false, timers = [];

    const span = (cls, text = "") => Object.assign(document.createElement("span"), { className: cls, textContent: text });

    // Menu / Close: two stacked copies of each letter, which roll on hover
    menuBtn.querySelectorAll("[data-sm-text]").forEach((el) => {
      const letters = [...el.textContent].map((c, i) => {
        const cell = span("sm-tchar");
        cell.style.setProperty("--i", i);
        cell.append(span("sm-ttop", c), span("sm-tbot", c));
        return cell;
      });
      el.replaceChildren(...letters);
    });

    // Big links: a mask round every letter, plus the copy that rolls in on hover
    const links = [...overlay.querySelectorAll("[data-sm-link]")];
    links.forEach((link, row) => {
      const label = link.textContent.trim(), delay = 450 + row * 80;
      const roll = span("sm-roll"), clone = span("sm-clone"), mark = span("sm-mark"), units = [];
      [...label].forEach((c, i) => {
        const mask = span("sm-mask"), unit = span("sm-unit", c), copy = span("", c);
        mask.style.setProperty("--i", i);
        copy.style.setProperty("--i", i);
        mask.append(unit); roll.append(mask); clone.append(copy); units.push(unit);
      });
      roll.append(clone);
      if (link.hasAttribute("aria-current")) mark.append(document.createElement("i"));
      else if (link === citiesBtn) mark.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 12h17M13 5l7 7-7 7"/></svg>';
      link.setAttribute("aria-label", label);
      roll.setAttribute("aria-hidden", "true");
      mark.setAttribute("aria-hidden", "true");
      link.replaceChildren(roll, mark);
      const item = link.closest(".sm-item");
      item.style.setProperty("--i", row);
      item.style.setProperty("--last", links.length - 1);
      item.style.setProperty("--sm-delay", `${delay}ms`);
      reveals.push({ units, delay });
    });
    overlay.querySelectorAll("[data-sm-sub]").forEach((el, i) => reveals.push({ units: [el], delay: 700 + i * 60 }));

    const clear = () => { playing.forEach((a) => a.cancel()); playing = []; };
    const rise = () => {
      clear();
      if (calm.matches) return;
      reveals.forEach(({ units, delay }) => units.forEach((u, i) => playing.push(u.animate(
        [{ transform: "translateY(108%)" }, { transform: "none" }],
        // endDelay pads every letter to the end of its word, so playing backwards keeps the order
        { duration: 950, delay: delay + i * 20, endDelay: (units.length - 1 - i) * 20, easing: "cubic-bezier(.165, 1, .32, 1)", fill: "both" },
      ))));
    };
    const sink = () => playing.forEach((a) => { if (!a.currentTime) a.pause(); else { a.playbackRate = -2.1; a.play(); } });

    const showCities = (on, focus) => {
      panel.classList.toggle("is-cities", on);
      citiesBtn.setAttribute("aria-expanded", String(on));
      if (focus) (on ? backBtn : citiesBtn).focus({ preventScroll: true });
    };

    const setOpen = (next, byKeyboard) => {
      if (next === open) return;
      open = next;
      timers.forEach(clearTimeout);
      timers = [];
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      overlay.classList.toggle("is-open", open);
      document.documentElement.style.overflow = open ? "hidden" : "";
      if (open) {
        showCities(false);
        head.classList.add("is-nav-open");
        panel.classList.remove("is-closing");
        panel.classList.add("is-open", "is-in");
        rise();
        (byKeyboard ? links[0] : overlay).focus({ preventScroll: true });
      } else {
        // letters drop first, then the panel lifts away
        if (overlay.contains(document.activeElement)) menuBtn.focus({ preventScroll: true });
        panel.classList.remove("is-in");
        sink();
        const wait = calm.matches ? 0 : 650;
        timers.push(setTimeout(() => { panel.classList.remove("is-open"); panel.classList.add("is-closing"); }, wait));
        timers.push(setTimeout(() => head.classList.remove("is-nav-open"), wait && wait + 300));
        timers.push(setTimeout(() => { panel.classList.remove("is-closing"); showCities(false); clear(); }, wait && wait + 900));
      }
    };

    menuBtn.addEventListener("click", (e) => setOpen(!open, e.detail === 0));
    citiesBtn.addEventListener("click", () => showCities(true, true));
    backBtn.addEventListener("click", () => showCities(false, true));
    document.addEventListener("click", (e) => { if (open && e.target.closest(".site-header a, .sm-overlay a")) setOpen(false); });
    document.addEventListener("keydown", (e) => {
      if (!open) return;
      if (e.key === "Escape") { panel.classList.contains("is-cities") ? showCities(false, true) : setOpen(false); return; }
      if (e.key !== "Tab") return;
      const stops = [...head.querySelectorAll("a, button"), ...overlay.querySelectorAll("a, button")]
        .filter((el) => el.getClientRects().length && getComputedStyle(el).visibility !== "hidden");
      const at = stops.indexOf(document.activeElement), last = stops.length - 1;
      const to = at < 0 ? (e.shiftKey ? last : stops.indexOf(links[0])) : at + (e.shiftKey ? -1 : 1);
      e.preventDefault();
      stops[to < 0 ? last : to > last ? 0 : to].focus();
    });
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
  const HEADINGS = ".hero h1, .page-hero h1, .section__head h2, .about__copy h2, .team-preview__copy h2, .story__copy h2, .area h2, .faq h2, .hiring h2, .closing h2, .clips__cta p";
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
    ".trust li", ".estimate-note", ".svc-list li", ".about__copy > p", ".about__points li", ".about__grid img",
    ".owner-cards li", ".hiring__text > *", ".hiring__cta",
    ".reviews__source", ".review", ".reviews__thanks", ".reviews__leave", ".area__cities li", ".area__more",
    ".faq__list details", ".closing__row > *", ".site-footer__grid > div",
    ".glance__row > div", ".story__copy > p", ".founder", ".commitments li", ".role", ".roles__points li", ".apply",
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
  const GROW = ".about__grid, .story__photo, .area__map, .hiring__box, .review--featured, .page-hero + section .video-grid";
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
