/* Book online page: one question per screen. Sends the same data as the home page estimate form. */
(() => {
  "use strict";
  const form = document.getElementById("book");
  if (!form) return;

  const qs = [...form.querySelectorAll(".bk-q")];
  const done = form.querySelector(".bk-done");
  const back = document.querySelector("[data-back]");
  const num = document.querySelector("[data-num]");
  const stepEls = [...document.querySelectorAll(".bk-step")];
  const answers = {}; // id -> string or array
  let current = 0;

  const labels = {
    services: "Services", property: "Property", systems: "AC systems", vents: "Vents", zip: "ZIP code",
    city: "City", timing: "When", name: "Name", phone: "Phone", email: "Email", notes: "Notes",
  };

  const rules = {
    services: (v) => (v && v.length ? "" : "Pick at least one service."),
    property: (v) => (v ? "" : "Pick your property type."),
    systems: (v) => (v ? "" : "Pick how many AC systems you have."),
    zip: (v) => (/^\d{5}$/.test(v || "") ? "" : "Enter a 5-digit ZIP code."),
    city: (v) => (v ? "" : "Pick your city."),
    timing: (v) => (v ? "" : "Pick when you'd like it done."),
    name: (v) => ((v || "").trim().length >= 2 ? "" : "Enter your name."),
    phone: (v) => ((v || "").replace(/\D/g, "").length >= 10 ? "" : "Enter your 10-digit phone number."),
    email: (v) => (!v ? "Enter your email so we can send your confirmation." : /^[a-z0-9._%+'-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(v.trim()) ? "" : "Check your email address."),
  };

  const valueOf = (q) => {
    const id = q.dataset.q;
    const t = q.dataset.type;
    if (t === "text" || t === "textarea") return q.querySelector(".bk-input").value.trim();
    return answers[id];
  };

  const setError = (q, msg) => {
    const e = q.querySelector(".bk-error");
    e.textContent = msg || "";
    return !msg;
  };

  const validate = (q) => {
    const id = q.dataset.q;
    if (q.dataset.type === "review") {
      return setError(q, form.querySelector('[name="consent"]').checked ? "" : "Check this box so we can contact you about your estimate.");
    }
    const rule = rules[id];
    return setError(q, rule ? rule(valueOf(q)) : "");
  };

  const render = (i) => {
    qs.forEach((q, k) => (q.hidden = k !== i));
    current = i;
    const q = qs[i];
    const sec = +q.dataset.section;
    stepEls.forEach((s, k) => {
      s.classList.toggle("is-current", k === sec);
      s.classList.toggle("is-done", k < sec);
    });
    num.textContent = Math.min(i + 1, qs.length - 1);
    document.querySelector(".bk-count").hidden = q.dataset.type === "review";
    back.hidden = i === 0;
    if (q.dataset.type === "review") fillSummary();
    const focusEl = q.querySelector(".bk-input") || q.querySelector(".bk-q__title");
    focusEl.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (history.replaceState) history.replaceState({ i }, "", `#${q.dataset.q}`);
  };

  const fillSummary = () => {
    const dl = form.querySelector("[data-summary]");
    dl.innerHTML = "";
    qs.forEach((q, k) => {
      const id = q.dataset.q;
      if (q.dataset.type === "review") return;
      let v = valueOf(q);
      if (Array.isArray(v)) v = v.join(", ");
      if (!v) return;
      const row = document.createElement("div");
      row.className = "bk-summary__row";
      const dt = document.createElement("dt");
      dt.textContent = labels[id] || id;
      const dd = document.createElement("dd");
      dd.textContent = v;
      const edit = document.createElement("button");
      edit.type = "button";
      edit.className = "bk-edit";
      edit.textContent = "Edit";
      edit.setAttribute("aria-label", `Edit ${labels[id] || id}`);
      edit.addEventListener("click", () => render(k));
      row.append(dt, dd, edit);
      dl.append(row);
    });
  };

  const next = () => {
    const q = qs[current];
    if (!validate(q)) return;
    if (q.dataset.type === "review") return submit();
    render(current + 1);
  };

  // Option buttons
  form.addEventListener("click", (e) => {
    const opt = e.target.closest(".bk-opt");
    if (!opt) return;
    const q = opt.closest(".bk-q");
    const id = q.dataset.q;
    const value = opt.dataset.value;
    if (q.dataset.type === "multi") {
      const set = new Set(answers[id] || []);
      set.has(value) ? set.delete(value) : set.add(value);
      answers[id] = [...q.querySelectorAll(".bk-opt")].map((b) => b.dataset.value).filter((v) => set.has(v));
      opt.setAttribute("aria-pressed", String(set.has(value)));
      setError(q, "");
    } else {
      answers[id] = value;
      q.querySelectorAll(".bk-opt").forEach((b) => b.setAttribute("aria-pressed", String(b === opt)));
      setError(q, "");
      setTimeout(next, 180); // tap to go on
    }
  });

  form.addEventListener("click", (e) => {
    if (e.target.closest("[data-next]")) next();
    if (e.target.closest("[data-skip]")) {
      const q = qs[current];
      const inp = q.querySelector(".bk-input");
      if (inp) inp.value = "";
      setError(q, "");
      render(current + 1);
    }
  });
  back.addEventListener("click", () => current > 0 && render(current - 1));

  form.addEventListener("input", (e) => {
    if (e.target.name === "zip") e.target.value = e.target.value.replace(/\D/g, "").slice(0, 5);
    const q = e.target.closest(".bk-q");
    if (q && q.querySelector(".bk-error").textContent) setError(q, "");
  });
  form.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.tagName !== "TEXTAREA" && e.target.tagName !== "BUTTON") {
      e.preventDefault();
      next();
    }
  });
  form.addEventListener("submit", (e) => e.preventDefault());

  const collect = () => {
    const v = (id) => {
      const q = form.querySelector(`[data-q="${id}"]`);
      const x = valueOf(q);
      return Array.isArray(x) ? x.join(", ") : x || "";
    };
    const params = new URLSearchParams(location.search);
    const data = {
      services: v("services"),
      property: v("property"),
      ac_systems: v("systems"),
      vents: v("vents") || "Not sure",
      zip: v("zip"),
      city: v("city"),
      timing: v("timing"),
      name: v("name"),
      phone: v("phone"),
      email: v("email"),
      notes: v("notes"),
      sms_consent: form.querySelector('[name="consent"]').checked ? "yes" : "no",
      tags: ["website lead", "online booking", `city: ${v("city") || "unknown"}`].join(", "),
      source_page: "book.html",
      submitted_at: new Date().toISOString(),
    };
    ["utm_source", "utm_medium", "utm_campaign", "gclid"].forEach((k) => params.get(k) && (data[k] = params.get(k)));
    return data;
  };

  let sending = false;
  const submit = async () => {
    if (sending) return;
    const q = qs[current];
    const btn = q.querySelector("[data-next]");
    sending = true;
    btn.disabled = true;
    btn.textContent = "Sending…";
    const data = collect();
    const endpoint = (window.DR_CONFIG && window.DR_CONFIG.formEndpoint) || "";
    try {
      let received = false;
      if (endpoint) {
        const res = await fetch(endpoint, { method: "POST", body: new URLSearchParams(data) });
        const reply = res.ok ? await res.json().catch(() => null) : null;
        if (!reply || reply.ok !== true) throw new Error("not received");
        received = true;
        if (window.DR_CONFIRM) window.DR_CONFIRM(data); // confirmation email to the customer
      } else {
        console.info("[D&R] No form endpoint set in js/config.js. This is what would be sent:", data);
      }
      qs.forEach((x) => (x.hidden = true));
      document.querySelector(".bk-steps").hidden = true;
      document.querySelector(".bk-count").hidden = true;
      back.hidden = true;
      done.hidden = false;
      done.focus();
      // Same tracking as the home page form: only when the sheet confirmed it saved the request.
      if (received && typeof window.gtag === "function") {
        window.gtag("event", "generate_lead");
        if (window.DR_ADS && window.DR_ADS.lead) window.gtag("event", "conversion", { send_to: window.DR_ADS.lead });
      }
    } catch (err) {
      setError(q, "Your request didn't send. Check your connection and press the button again, or call us.");
      btn.disabled = false;
      btn.textContent = "Request my free estimate";
      sending = false;
    }
  };

  // Phone taps (same events as the rest of the site)
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (!a || typeof window.gtag !== "function") return;
    window.gtag("event", "phone_call_click");
    if (window.DR_ADS && window.DR_ADS.call) window.gtag("event", "conversion", { send_to: window.DR_ADS.call });
  });

  render(0);
})();
