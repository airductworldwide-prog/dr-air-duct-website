(() => {
  "use strict";

  /* ---------- Mobile nav + locations dropdown ---------- */
  const nav = document.getElementById("site-nav");
  const toggle = document.querySelector(".nav-toggle");
  const dropBtn = document.querySelector(".nav__drop-btn");

  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
  });
  nav?.addEventListener("click", (e) => {
    if (e.target.closest("a") && nav.classList.contains("is-open")) toggle.click();
  });
  dropBtn?.addEventListener("click", () => {
    dropBtn.setAttribute("aria-expanded", String(dropBtn.getAttribute("aria-expanded") !== "true"));
  });
  document.addEventListener("click", (e) => {
    if (dropBtn && !e.target.closest(".nav__drop")) dropBtn.setAttribute("aria-expanded", "false");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (dropBtn?.getAttribute("aria-expanded") === "true") { dropBtn.setAttribute("aria-expanded", "false"); dropBtn.focus(); }
    if (nav?.classList.contains("is-open")) { toggle.click(); toggle.focus(); }
  });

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

  /* ---------- Quote form ---------- */
  const form = document.getElementById("quote");
  if (!form) return;

  const steps = [...form.querySelectorAll(".quote__step")];
  const btnNext = form.querySelector("[data-next]");
  const btnBack = form.querySelector("[data-back]");
  const btnSubmit = form.querySelector("[data-submit]");
  const stepNum = form.querySelector("[data-step-num]");
  const done = form.querySelector(".quote__done");
  const fail = form.querySelector(".quote__fail");
  const progress = [12, 50, 88];
  let current = 0;

  const show = (i, focus = true) => {
    current = i;
    steps.forEach((s, n) => (s.hidden = n !== i));
    btnBack.hidden = i === 0;
    btnNext.hidden = i === steps.length - 1;
    btnSubmit.hidden = i !== steps.length - 1;
    stepNum.textContent = i + 1;
    form.style.setProperty("--progress", `${progress[i]}%`);
    if (focus) steps[i].querySelector("input, select, textarea")?.focus({ preventScroll: true });
  };

  const setError = (el, errId, msg) => {
    const err = form.querySelector(`#${errId}`);
    if (err) err.textContent = msg || "";
    if (el) el.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  };

  const rules = {
    services: () => form.querySelectorAll('input[name="services"]:checked').length ? "" : "Pick at least one service.",
    property: (el) => el.value ? "" : "Select your property type.",
    systems: (el) => el.value ? "" : "Select how many AC systems you have.",
    zip: (el) => /^\d{5}$/.test(el.value.trim()) ? "" : "Enter a 5-digit ZIP code.",
    city: (el) => el.value ? "" : "Select your city.",
    timing: () => form.querySelector('input[name="timing"]:checked') ? "" : "Choose when you'd like the cleaning.",
    name: (el) => el.value.trim().length >= 2 ? "" : "Enter your name.",
    phone: (el) => el.value.replace(/\D/g, "").length >= 10 ? "" : "Enter your 10-digit phone number.",
    email: (el) => !el.value.trim() ? "Enter your email so we can send your confirmation." : /^[a-z0-9._%+'-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(el.value.trim()) ? "" : "Check your email address.",
    consent: (el) => el.checked ? "" : "Check this box so we can contact you about your estimate.",
  };

  const validateStep = (i) => {
    const step = steps[i];
    let firstBad = null;
    for (const [key, rule] of Object.entries(rules)) {
      const group = step.querySelector(`[data-group="${key}"]`);
      const el = step.querySelector(`[name="${key}"]:not([type="hidden"])`);
      if (!group && !el) continue;
      const msg = rule(el);
      const target = group ? (group.matches(".chips") ? group : group.querySelector(".chips")) : el;
      if (!setError(target, `err-${key}`, msg) && !firstBad) firstBad = group ? group.querySelector("input") : el;
    }
    firstBad?.focus();
    return !firstBad;
  };

  // Clear an error as soon as the field is fixed.
  form.addEventListener("change", (e) => {
    const name = e.target.name;
    if (rules[name] && e.target.closest(".quote__step") && form.querySelector(`#err-${name}`)?.textContent) {
      const group = e.target.closest(".chips");
      setError(group || e.target, `err-${name}`, rules[name](e.target));
    }
  });
  form.addEventListener("input", (e) => {
    if (e.target.name === "zip") e.target.value = e.target.value.replace(/\D/g, "").slice(0, 5);
  });

  btnNext.addEventListener("click", () => validateStep(current) && show(current + 1));
  btnBack.addEventListener("click", () => show(current - 1));
  // Enter key on steps 1–2 moves forward instead of submitting.
  form.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.tagName !== "TEXTAREA" && current < steps.length - 1) {
      e.preventDefault();
      btnNext.click();
    }
  });

  const collect = () => {
    const fd = new FormData(form);
    const params = new URLSearchParams(location.search);
    const data = {
      services: fd.getAll("services").join(", "),
      property: fd.get("property") || "",
      ac_systems: fd.get("systems") || "",
      vents: fd.get("vents") || "Not sure",
      zip: fd.get("zip") || "",
      city: fd.get("city") || "",
      timing: fd.get("timing") || "",
      name: fd.get("name") || "",
      phone: fd.get("phone") || "",
      email: fd.get("email") || "",
      notes: fd.get("notes") || "",
      sms_consent: fd.get("consent") ? "yes" : "no",
      // Tags for routing in GoHighLevel / Sheets
      tags: ["website lead", `city: ${fd.get("city") || "unknown"}`].join(", "),
      source_page: location.pathname.split("/").pop() || "index.html",
      submitted_at: new Date().toISOString(),
    };
    ["utm_source", "utm_medium", "utm_campaign", "gclid"].forEach((k) => params.get(k) && (data[k] = params.get(k)));
    return data;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validateStep(current)) return;
    fail.hidden = true;
    btnSubmit.setAttribute("aria-busy", "true");
    btnSubmit.disabled = true;
    btnSubmit.textContent = "Sending…";

    const data = collect();
    const endpoint = (window.DR_CONFIG && window.DR_CONFIG.formEndpoint) || "";
    try {
      let received = false;
      if (endpoint) {
        // Sent as a simple form post, and the reply is read: the Google Sheets script answers {"ok":true}
        // only after the request is saved. Anything else counts as not received.
        const res = await fetch(endpoint, { method: "POST", body: new URLSearchParams(data) });
        const reply = res.ok ? await res.json().catch(() => null) : null;
        if (!reply || reply.ok !== true) throw new Error("not received");
        received = true;
        if (window.DR_CONFIRM) window.DR_CONFIRM(data); // confirmation email to the customer
      } else {
        console.info("[D&R] No form endpoint set in js/config.js. This is what would be sent:", data);
      }
      steps.forEach((s) => (s.hidden = true));
      form.classList.add("is-done");
      done.hidden = false; // shows "Request sent"
      done.focus();
      // Google Analytics: one generate_lead, in the same success path that shows "Request sent",
      // and only when the sheet confirmed it saved the request. No form details are sent with it.
      if (received && !form.dataset.leadTracked && typeof window.gtag === "function") {
        form.dataset.leadTracked = "1";
        window.gtag("event", "generate_lead");
        // Google Ads: the "Submit lead form" conversion, same rule (only when the request was saved).
        if (window.DR_ADS && window.DR_ADS.lead) window.gtag("event", "conversion", { send_to: window.DR_ADS.lead });
      }
    } catch (err) {
      fail.textContent = "Your request didn't send. Check your connection and press Send again, or call us.";
      fail.hidden = false;
      btnSubmit.disabled = false;
      btnSubmit.removeAttribute("aria-busy");
      btnSubmit.textContent = "Request my free estimate";
    }
  });

  /* ---------- 1-minute countdown: waits at 01:00, starts the first time someone uses the form ---------- */
  const timer = form.querySelector("[data-timer]");
  if (timer) {
    const tNum = timer.querySelector("[data-timer-num]");
    const LIMIT = 60;
    let start = 0, tick = 0;
    const render = () => {
      const used = Math.min((Date.now() - start) / 1000, LIMIT);
      const left = Math.ceil(LIMIT - used);
      tNum.textContent = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
      timer.style.setProperty("--left", (LIMIT - used) / LIMIT);
      if (used >= LIMIT || form.classList.contains("is-done")) stop();
    };
    const stop = () => { clearInterval(tick); timer.classList.remove("is-running"); };
    const begin = (e) => {
      if (start || !e.target.closest("input, select, textarea, label, [data-next]")) return;
      start = Date.now();
      timer.classList.add("is-running");
      ["focusin", "input", "change", "pointerdown"].forEach((t) => form.removeEventListener(t, begin));
      render();
      tick = setInterval(render, 200);
    };
    ["focusin", "input", "change", "pointerdown"].forEach((t) => form.addEventListener(t, begin));
  }

  show(0, false);
})();

/* ---------- Home video: plays once (muted) when it scrolls into view, then stays paused ---------- */
(() => {
  const v = document.querySelector("video[data-autoplay-once]");
  if (!v) return;
  let played = false;
  const go = () => { if (played) return; played = true; v.muted = true; const p = v.play(); if (p) p.catch(() => {}); };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); go(); } }, { threshold: 0.5 });
    io.observe(v);
  } else go();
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
  const HEADINGS = ".hero h1, .page-hero h1, .section__head h2, .about__copy h2, .team-preview__copy h2, .intro-video__copy h2, .story__copy h2, .area h2, .faq h2, .hiring h2, .closing h2, .clips__cta p";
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
    ".owner-cards li", ".team-preview__copy .btn", ".hiring__text > *", ".hiring__cta", ".intro-video__actions", ".intro-video__note",
    ".reviews__source", ".review", ".reviews__thanks", ".reviews__leave", ".area__cities li", ".area__more",
    ".faq__list details", ".closing__row > *", ".site-footer__grid > div",
    ".glance__row > div", ".story__copy > p", ".founder", ".commitments li", ".role", ".roles__points li", ".apply",
    ".clip", ".clips__cta .btn", ".work-video", ".work-photo", ".ba", ".page-hero .btn", ".crumbs",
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

  // 3) Big media grows from 94% to full size as it moves up the screen.
  const GROW = ".intro-video__frame, .about__grid, .story__photo, .area__map, .hiring__box, .review--featured, .page-hero + section .video-grid";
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
