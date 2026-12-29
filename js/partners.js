/* Partner portal screens. Data and permissions live in netlify/functions/partners/partners.mjs. */
(() => {
  "use strict";
  const STAGES = [
    ["new", "Sent to D&R"], ["contacted", "Customer contacted"], ["estimate_booked", "Estimate booked"],
    ["estimate_done", "Estimate done"], ["job_booked", "Job booked"], ["paid", "Paid customer"], ["lost", "Didn't book"],
  ];
  const STAGE = Object.fromEntries(STAGES);
  const SERVICES = ["Air ducts", "Dryer vent", "Coil & blower", "Sanitizing or mold", "AC service", "Not sure"];
  const PHONE = "(718) 825-9915";
  const app = document.getElementById("app"), sheet = document.getElementById("sheet"), toast = document.getElementById("toast");
  const state = { me: null, referrals: [], accounts: [], tab: "referrals", stage: "all", partner: "all", q: "", open: null, loaded: 0 };

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const isTeam = () => state.me?.role === "team";
  const tel = (p) => String(p || "").replace(/[^\d+]/g, "");
  const nice = (p) => { const d = String(p || "").replace(/\D/g, "").replace(/^1(?=\d{10}$)/, ""); return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : p; };
  const day = (t) => new Date(t).toLocaleDateString("en-US", { month: "short", day: "numeric", ...(new Date(t).getFullYear() !== new Date().getFullYear() && { year: "numeric" }) });
  const when = (t) => `${day(t)}, ${new Date(t).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;
  const business = (id) => state.accounts.find((a) => a.id === id)?.business || "";
  const count = (n, one, many = `${one}s`) => `<b>${n}</b> ${n === 1 ? one : many}`;
  let toastTimer;
  const say = (msg) => { toast.textContent = msg; clearTimeout(toastTimer); toastTimer = setTimeout(() => (toast.textContent = ""), 4000); };

  const call = async (action, data = {}) => {
    let res, body;
    try {
      res = await fetch("/api/partners", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...data, action }) });
      body = await res.json();
    } catch { throw new Error("Couldn't reach the portal. Check your connection and try again."); }
    if (!res.ok) {
      const err = new Error(body.error || "Something went wrong. Please try again.");
      err.status = res.status;
      if (res.status === 401 && state.me) { state.me = null; if (sheet.open) sheet.close(); signIn("Please sign in again."); }
      throw err;
    }
    return body;
  };

  // Runs a form: shows the error next to the button and blocks double taps.
  const onSubmit = (form, fn) => form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector("[type=submit]"), box = form.querySelector(".form-error");
    if (btn.disabled) return;
    btn.disabled = true; box.textContent = "";
    try { await fn(Object.fromEntries(new FormData(form)), form); }
    catch (err) { box.textContent = err.message; }
    finally { btn.disabled = false; }
  });
  const field = (name, label, { type = "text", value = "", hint = "", auto = "off", required = true, min } = {}) => `
    <div class="field"><label for="f-${name}">${label}${required ? "" : ' <span class="muted">(optional)</span>'}</label>
    <input id="f-${name}" name="${name}" type="${type}" value="${esc(value)}" autocomplete="${auto}"${required ? " required" : ""}${min ? ` minlength="${min}"` : ""} maxlength="200">${hint ? `<small>${hint}</small>` : ""}</div>`;
  const error = `<p class="form-error" role="alert"></p>`;
  const newPassword = field("password", "Create a password", { type: "password", auto: "new-password", hint: "At least 10 characters.", min: 10 });

  /* ---------- Signed-out screens ---------- */
  const gate = (html) => {
    app.innerHTML = `<main class="gate"><a href="/"><img src="/images/logo.png" width="400" height="175" alt="D&amp;R Air Duct Cleaning home"></a>${html}</main>`;
  };
  const enter = async (r) => { state.me = r.me; await load(); };

  const signIn = (message = "") => {
    gate(`<h1>Partner portal</h1><p>Send us customers and follow each one from first call to paid job.</p>
      <form>${field("email", "Email", { type: "email", auto: "username" })}${field("password", "Password", { type: "password", auto: "current-password" })}
      ${error}<button class="btn" type="submit">Sign in</button></form>
      <div class="gate__more"><p>New here? <button class="btn btn--link" type="button" data-go="signup">Create a partner account</button></p>
      <p class="muted">Forgot your password? Call or text <a href="tel:7188259915">${PHONE}</a> and we'll send you a reset link.</p></div>`);
    app.querySelector(".form-error").textContent = message;
    app.querySelector("[data-go]").onclick = signUp;
    onSubmit(app.querySelector("form"), async (d) => enter(await call("signin", d)));
  };

  const signUp = () => {
    gate(`<h1>Create a partner account</h1><p>For businesses that send customers to D&amp;R. We approve each account before it opens.</p>
      <form>${field("business", "Business name", { auto: "organization" })}${field("name", "Your name", { auto: "name" })}
      ${field("phone", "Phone", { type: "tel", auto: "tel" })}${field("email", "Email", { type: "email", auto: "username" })}${newPassword}
      ${error}<button class="btn" type="submit">Create account</button></form>
      <div class="gate__more"><button class="btn btn--link" type="button">Back to sign in</button></div>`);
    app.querySelector(".btn--link").onclick = () => signIn();
    onSubmit(app.querySelector("form"), async (d) => {
      await call("signup", d);
      gate(`<h1>Account created</h1><p>D&amp;R needs to approve it before you can sign in. To speed it up, call or text <a href="tel:7188259915">${PHONE}</a>.</p>
        <p><button class="btn btn--link" type="button">Back to sign in</button></p>`);
      app.querySelector(".btn--link").onclick = () => signIn();
    });
  };

  const acceptLink = async (token) => {
    let l;
    try { l = await call("link", { token }); } catch (err) { return signIn(err.message); }
    const reset = l.type === "reset", team = l.role === "team";
    gate(`<h1>${reset ? "Choose a new password" : team ? "Set up your D&amp;R account" : `Welcome, ${esc(l.business)}`}</h1>
      <p>${reset ? `For ${esc(l.email)}.` : team ? "You'll see every partner and every referral." : "Set up your sign-in to send customers to D&amp;R and follow each one."}</p>
      <form>${reset ? `<input type="email" name="email" value="${esc(l.email)}" autocomplete="username" hidden>` : `${field("name", "Your name", { value: l.name, auto: "name" })}
      ${team ? "" : field("phone", "Phone", { type: "tel", value: l.phone, auto: "tel" })}${field("email", "Email", { type: "email", auto: "username" })}`}
      ${newPassword}${error}<button class="btn" type="submit">${reset ? "Save password" : "Create account"}</button></form>`);
    onSubmit(app.querySelector("form"), async (d) => {
      const r = await call("accept", { ...d, token });
      history.replaceState(null, "", location.pathname);
      await enter(r);
    });
  };

  /* ---------- Main screen ---------- */
  const load = async () => {
    const d = await call("load");
    Object.assign(state, { me: d.me, referrals: d.referrals, accounts: d.accounts || [], loaded: Date.now() });
    render();
  };
  const put = (r) => {
    const i = state.referrals.findIndex((x) => x.id === r.id);
    if (i < 0) state.referrals.push(r); else state.referrals[i] = r;
    renderMain();
  };

  const duct = (stage) => {
    const at = STAGES.findIndex(([k]) => k === stage), lost = stage === "lost";
    return `<span class="duct${lost ? " duct--lost" : stage === "paid" ? " duct--paid" : ""}" aria-hidden="true">${STAGES.slice(0, 6).map((_, i) => `<i class="${lost ? "" : i < at ? "on" : i === at ? "now" : ""}"></i>`).join("")}</span>
      <span class="step${lost ? " step--lost" : stage === "paid" ? " step--paid" : ""}">${esc(STAGE[stage])}</span>`;
  };
  const tally = (list) => {
    const paid = list.filter((r) => r.stage === "paid").length, lost = list.filter((r) => r.stage === "lost").length;
    return { all: list.length, paid, open: list.length - paid - lost };
  };
  const totals = (t) => `${count(t.all, "referral")}, ${count(t.open, "in progress", "in progress")}, <span class="is-paid">${count(t.paid, "paid customer")}</span>`;

  const render = () => {
    app.innerHTML = `<header class="bar"><div class="wrap bar__row"><a href="/"><img src="/images/logo.png" width="400" height="175" alt="D&amp;R Air Duct Cleaning home"></a>
      <div class="bar__who"><strong>${esc(state.me.business)}</strong><span>${esc(state.me.name)}</span></div>
      <button class="btn btn--link" type="button" id="signout">Sign out</button></div></header><main class="wrap" id="main"></main>`;
    document.getElementById("signout").onclick = async () => {
      try { await call("signout"); } catch (err) { return say(err.message); }
      Object.assign(state, { me: null, referrals: [], accounts: [] }); signIn();
    };
    renderMain();
  };

  const renderMain = () => {
    const main = document.getElementById("main");
    if (!main) return;
    const waiting = state.accounts.filter((a) => a.status === "pending").length;
    const onPartners = isTeam() && state.tab === "partners";
    main.innerHTML = `${isTeam() ? `<nav class="tabs" aria-label="Portal"><button type="button" data-tab="referrals"${onPartners ? "" : ' aria-current="page"'}>Referrals</button>
      <button type="button" data-tab="partners"${onPartners ? ' aria-current="page"' : ""}>Partners${waiting ? `<span class="new">${waiting} to approve</span>` : ""}</button></nav>` : ""}
      <div class="head"><h1>${onPartners ? "Partners" : isTeam() ? "All referrals" : "Your referrals"}</h1>
      <button class="btn" type="button" id="add">${onPartners ? "Add a partner" : isTeam() ? "Add a referral" : "Send a referral"}</button></div>
      <div id="content"></div>`;
    main.querySelectorAll("[data-tab]").forEach((b) => (b.onclick = () => { state.tab = b.dataset.tab; renderMain(); }));
    document.getElementById("add").onclick = () => (onPartners ? addPartner() : referralForm());
    (onPartners ? renderPartners : renderReferrals)(document.getElementById("content"));
  };

  const renderReferrals = (box) => {
    if (!state.referrals.length) {
      box.innerHTML = `<div class="empty"><h2>${isTeam() ? "No referrals yet" : "Send your first customer"}</h2><p>${isTeam()
        ? "Add your partners and send each one their invite link. Every customer they send will show up here."
        : "Add a customer's name and number, and D&amp;R will call them about a free estimate. You'll see every step here, from the first call to the paid job."}</p></div>`;
      return;
    }
    const partners = state.accounts.filter((a) => a.role === "partner").sort((a, b) => a.business.localeCompare(b.business));
    box.innerHTML = `<p class="totals" id="totals"></p><div class="filters">
      <div><label for="q">Find a customer</label><input id="q" type="search" value="${esc(state.q)}" placeholder="Name, phone or city"></div>
      <div><label for="stage">Step</label><select id="stage"><option value="all">All steps</option><option value="open">In progress</option>${STAGES.map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("")}</select></div>
      ${isTeam() ? `<div><label for="partner">Partner</label><select id="partner"><option value="all">All partners</option>${partners.map((p) => `<option value="${p.id}">${esc(p.business)}</option>`).join("")}</select></div>` : ""}</div>
      <div id="rows"></div>`;
    for (const id of ["q", "stage", "partner"]) {
      const n = document.getElementById(id);
      if (!n) continue;
      n.value = state[id];
      n.addEventListener("input", () => { state[id] = n.value; rows(); });
    }
    rows();
  };
  const rows = () => {
    const q = state.q.trim().toLowerCase(), digits = q.replace(/\D/g, "");
    const mine = state.referrals.filter((r) => state.partner === "all" || r.partnerId === state.partner);
    document.getElementById("totals").innerHTML = totals(tally(mine));
    const list = mine.filter((r) => (state.stage === "all" || (state.stage === "open" ? !["paid", "lost"].includes(r.stage) : r.stage === state.stage)) &&
      (!q || `${r.name} ${r.city} ${r.email}`.toLowerCase().includes(q) || (digits.length > 2 && tel(r.phone).includes(digits)))).sort((a, b) => b.updated - a.updated);
    const box = document.getElementById("rows");
    box.innerHTML = list.length ? `<ul class="list">${list.map((r) => `<li><button class="ref" type="button" data-id="${r.id}">
      <span><span class="ref__name">${esc(r.name)}</span>${r.unread ? '<span class="new">New</span>' : ""}<span class="ref__sub">${esc([isTeam() ? business(r.partnerId) : "", r.city].filter(Boolean).join(", ") || nice(r.phone))}</span></span>
      <span class="ref__run">${duct(r.stage)}</span><span class="ref__when">Updated ${day(r.updated)}</span></button></li>`).join("")}</ul>`
      : `<div class="empty"><h2>No matches</h2><p>Change the search or filters to see more customers.</p></div>`;
    box.querySelectorAll("[data-id]").forEach((b) => (b.onclick = () => openReferral(b.dataset.id)));
  };

  /* ---------- Side sheet ---------- */
  const showSheet = (title, html) => {
    sheet.innerHTML = `<div class="sheet__top"><h2 id="sheet-title">${title}</h2><button class="btn" type="button" id="close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>Close</button></div><div class="sheet__body">${html}</div>`;
    document.getElementById("close").onclick = () => sheet.close();
    if (!sheet.open) sheet.showModal();
  };
  // The browser reports a close slightly late, so skip it if another panel has already opened.
  sheet.addEventListener("close", () => { if (sheet.open) return; state.open = null; sheet.innerHTML = ""; });

  const referralForm = (r) => {
    const partners = state.accounts.filter((a) => a.role === "partner" && a.status !== "pending").sort((a, b) => a.business.localeCompare(b.business));
    if (isTeam() && !r && !partners.length) { state.tab = "partners"; renderMain(); return say("Add a partner first."); }
    showSheet(r ? "Edit customer" : isTeam() ? "Add a referral" : "Send a referral", `<form>
      ${isTeam() && !r ? `<div class="field"><label for="f-partnerId">Sent by</label><select id="f-partnerId" name="partnerId" required><option value="">Choose a partner</option>${partners.map((p) => `<option value="${p.id}"${p.id === state.partner ? " selected" : ""}>${esc(p.business)}</option>`).join("")}</select></div>` : ""}
      ${field("name", "Customer's name", { value: r?.name })}
      <div class="two">${field("phone", "Phone", { type: "tel", value: r?.phone })}${field("city", "City", { value: r?.city, required: false })}</div>
      ${field("email", "Email", { type: "email", value: r?.email, required: false })}
      <fieldset class="field"><legend>What do they need?</legend><div class="checks">${SERVICES.map((s) => `<label class="check"><input type="checkbox" name="services" value="${esc(s)}"${r?.services.includes(s) ? " checked" : ""}>${esc(s)}</label>`).join("")}</div></fieldset>
      ${r ? "" : `<div class="field"><label for="f-note">Anything we should know? <span class="muted">(optional)</span></label><textarea id="f-note" name="note" maxlength="2000"></textarea></div>
      <label class="check field"><input type="checkbox" name="consent" required><span>The customer said it's OK for D&amp;R to contact them.</span></label><br>`}
      ${error}<button class="btn" type="submit">${r ? "Save changes" : isTeam() ? "Add referral" : "Send referral"}</button></form>`);
    onSubmit(sheet.querySelector("form"), async (d, form) => {
      const data = { ...d, services: new FormData(form).getAll("services"), consent: d.consent === "on" };
      const out = await call(r ? "edit" : "add", r ? { ...data, id: r.id, partnerId: r.partnerId } : data);
      put(out.referral);
      if (r) return openReferral(r.id);
      sheet.close();
      say(isTeam() ? "Referral added." : "Referral sent to D&R.");
    });
  };

  const openReferral = (id) => {
    const r = state.referrals.find((x) => x.id === id);
    if (!r) return;
    state.open = id;
    const at = STAGES.findIndex(([k]) => k === r.stage);
    const reached = {};
    for (const e of r.events) { if (e.type === "created") reached.new = e; if (e.type === "stage") reached[e.stage] = e; }
    const twin = isTeam() && state.referrals.find((x) => x.partnerId !== r.partnerId && tel(x.phone).slice(-10) === tel(r.phone).slice(-10));
    const line = (e) => e.type === "note"
      ? `<li><div class="msg${e.side === (isTeam() ? "team" : "partner") ? " mine" : ""}"><small>${esc(e.by)}${e.side === "team" ? " (D&amp;R)" : ""}, ${when(e.at)}</small>${esc(e.text)}</div></li>`
      : `<li class="move">${esc(e.by)}${e.side === "team" ? " (D&amp;R)" : ""} ${e.type === "stage" ? `moved this to "${esc(STAGE[e.stage])}"` : e.type === "edited" ? "edited the customer's details" : "added this customer"}, ${when(e.at)}</li>`;
    showSheet(esc(r.name), `
      ${twin ? `<section><p><strong>Also sent by ${esc(business(twin.partnerId))}</strong> on ${day(twin.created)}. This one was sent ${day(r.created)}.</p></section>` : ""}
      <section><h3>Where it stands</h3><p class="muted group">Tap a step to update it. Both sides see the change.</p>
      <ol class="steps">${STAGES.map(([k, v], i) => `<li class="${i === at ? `now${k === "paid" ? " is-paid" : k === "lost" ? " is-lost" : ""}` : i < at && r.stage !== "lost" ? "on" : ""}"><button type="button" data-stage="${k}"${i === at ? ' aria-current="step"' : ""}>${esc(v)}${reached[k] && (i <= at) ? `<small>${day(reached[k].at)}</small>` : ""}</button></li>`).join("")}</ol></section>
      <section><h3>Customer</h3><dl class="facts"><dt>Phone</dt><dd><a href="tel:${esc(tel(r.phone))}">${esc(nice(r.phone))}</a></dd>
      ${r.email ? `<dt>Email</dt><dd><a href="mailto:${esc(r.email)}">${esc(r.email)}</a></dd>` : ""}${r.city ? `<dt>City</dt><dd>${esc(r.city)}</dd>` : ""}
      ${r.services.length ? `<dt>Needs</dt><dd>${esc(r.services.join(", "))}</dd>` : ""}${isTeam() ? `<dt>Sent by</dt><dd>${esc(business(r.partnerId))}</dd>` : ""}</dl>
      <div class="actions"><button class="btn btn--link" type="button" id="edit">Edit details</button>${isTeam() ? '<button class="btn btn--link" type="button" id="remove">Delete referral</button>' : ""}</div></section>
      <section><h3>Messages and history</h3><ul class="log">${r.events.map(line).join("")}</ul>
      <form><div class="field"><label for="f-text">Message to ${isTeam() ? esc(business(r.partnerId)) : "D&amp;R"}</label><textarea id="f-text" name="text" maxlength="2000" required></textarea></div>${error}<button class="btn" type="submit">Send message</button></form></section>`);
    const ids = { id: r.id, partnerId: r.partnerId };
    const keepScroll = (out) => { const y = sheet.scrollTop; put(out.referral); if (state.open === id) { openReferral(id); sheet.scrollTop = y; } };
    sheet.querySelectorAll("[data-stage]").forEach((b) => (b.onclick = async () => {
      if (b.dataset.stage === r.stage) return;
      sheet.querySelectorAll("[data-stage]").forEach((x) => (x.disabled = true));
      try { keepScroll(await call("stage", { ...ids, stage: b.dataset.stage })); say(`Moved to "${STAGE[b.dataset.stage]}".`); }
      catch (err) { say(err.message); sheet.querySelectorAll("[data-stage]").forEach((x) => (x.disabled = false)); }
    }));
    onSubmit(sheet.querySelector("form"), async (d) => keepScroll(await call("note", { ...ids, text: d.text })));
    document.getElementById("edit").onclick = () => { state.open = null; referralForm(r); };
    const rm = document.getElementById("remove");
    if (rm) rm.onclick = async () => {
      if (!confirm(`Delete ${r.name} and all of its history? This can't be undone, and the partner will no longer see it.`)) return;
      try { await call("remove", ids); state.referrals = state.referrals.filter((x) => x.id !== r.id); sheet.close(); renderMain(); say("Referral deleted."); }
      catch (err) { say(err.message); }
    };
    if (r.unread) call("seen", ids).then((out) => put(out.referral)).catch(() => {});
  };

  /* ---------- Partners (D&R only) ---------- */
  const shareLink = (who, token, days, reset) => {
    const url = `${location.origin}/partners#link=${token}`;
    const msg = reset ? `Here's your link to choose a new D&R partner portal password: ${url}` : `Here's your link to set up your D&R partner account, where you can send us customers and follow each one: ${url}`;
    showSheet(reset ? "Password reset link" : "Invite link", `<p>Send this to <strong>${esc(who)}</strong> yourself, by text or email. It works once and expires in ${days} days.</p><br>
      <div class="field"><label for="msg">Message</label><textarea class="linkbox" id="msg" readonly>${esc(msg)}</textarea></div><button class="btn" type="button" id="copy">Copy message</button>`);
    document.getElementById("copy").onclick = async () => {
      const box = document.getElementById("msg");
      try { await navigator.clipboard.writeText(box.value); document.getElementById("copy").textContent = "Copied"; } catch { box.select(); say("Press copy on your keyboard or phone."); }
    };
  };
  const addPartner = () => {
    showSheet("Add a partner", `<p>You'll get a private link to send them. You can start adding their referrals right away, even before they sign up.</p><br><form>
      <div class="field"><label for="f-role">Who is this?</label><select id="f-role" name="role"><option value="partner">A business partner</option><option value="team">Someone at D&amp;R (sees everything)</option></select></div>
      <div id="biz">${field("business", "Business name")}</div>${field("name", "Contact's name", { required: false })}${field("phone", "Phone", { type: "tel", required: false })}
      ${error}<button class="btn" type="submit">Create invite link</button></form>`);
    const role = document.getElementById("f-role"), biz = document.getElementById("biz");
    role.onchange = () => { const t = role.value === "team"; biz.hidden = t; biz.querySelector("input").required = !t; };
    onSubmit(sheet.querySelector("form"), async (d) => {
      const out = await call("invite", d);
      state.accounts.push(out.account); renderMain();
      shareLink(out.account.role === "team" ? out.account.name : out.account.business, out.token, out.days, false);
    });
  };

  const renderPartners = (box) => {
    const partners = state.accounts.filter((a) => a.role === "partner");
    const team = state.accounts.filter((a) => a.role === "team");
    if (!partners.length) box.innerHTML = `<div class="empty"><h2>Add your first partner</h2><p>Enter the business name and you'll get a private link to text or email them. They pick their own password and only ever see the customers they sent.</p></div>`;
    const stats = (a) => tally(state.referrals.filter((r) => r.partnerId === a.id));
    const rank = { pending: 0, active: 1, invited: 1, off: 2 };
    const label = { pending: "Waiting for your OK", invited: "Hasn't signed up yet", off: "Turned off", active: "" };
    const row = (a) => `<li class="partner${a.status === "pending" ? " partner--wait" : ""}"><div><h3>${esc(a.role === "team" ? a.name : a.business)}${label[a.status] ? `<span class="tag">${label[a.status]}</span>` : ""}</h3>
      <p class="muted">${[a.role === "team" ? "" : esc(a.name), a.phone ? `<a href="tel:${esc(tel(a.phone))}">${esc(nice(a.phone))}</a>` : "", a.email ? `<a href="mailto:${esc(a.email)}">${esc(a.email)}</a>` : ""].filter(Boolean).join(", ")}</p>
      ${a.role === "partner" && a.status !== "pending" ? `<p>${totals(stats(a))}</p>` : ""}</div>
      <div class="actions" data-uid="${a.id}">${a.status === "pending" ? '<button class="btn" type="button" data-do="active">Approve</button><button class="btn btn--quiet" type="button" data-do="off">Decline</button>'
        : a.status === "off" ? '<button class="btn btn--quiet" type="button" data-do="active">Turn on</button>'
        : `${a.role === "partner" ? '<button class="btn btn--quiet" type="button" data-do="view">See referrals</button>' : ""}<button class="btn btn--link" type="button" data-do="link">${a.status === "invited" ? "New invite link" : "Reset password"}</button>${a.status === "active" && a.id !== state.me.id ? '<button class="btn btn--link" type="button" data-do="off">Turn off</button>' : ""}`}</div></li>`;
    partners.sort((a, b) => rank[a.status] - rank[b.status] || stats(b).paid - stats(a).paid || a.business.localeCompare(b.business));
    box.insertAdjacentHTML("beforeend", `${partners.length ? `<ul class="list">${partners.map(row).join("")}</ul>` : ""}<h2 class="group">D&amp;R team</h2><ul class="list">${team.map(row).join("")}</ul>`);
    box.querySelectorAll("[data-do]").forEach((b) => (b.onclick = async () => {
      const a = state.accounts.find((x) => x.id === b.parentElement.dataset.uid), act = b.dataset.do, who = a.role === "team" ? a.name : a.business;
      if (act === "view") { Object.assign(state, { tab: "referrals", partner: a.id, stage: "all", q: "" }); return renderMain(); }
      if (act === "off" && a.status === "active" && !confirm(`Turn off ${who}'s account? They'll be signed out. Their referrals stay here.`)) return;
      b.disabled = true;
      try {
        if (act === "link") { const out = await call("newlink", { uid: a.id }); b.disabled = false; return shareLink(who, out.token, out.days, out.type === "reset"); }
        Object.assign(a, (await call("status", { uid: a.id, status: act })).account);
        renderMain(); say(act === "active" ? `${who} can now sign in.` : `${who} is turned off.`);
      } catch (err) { b.disabled = false; say(err.message); }
    }));
  };

  /* ---------- Start ---------- */
  // Picks up the other side's changes when you come back to this tab.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && state.me && !sheet.open && Date.now() - state.loaded > 30000) load().catch(() => {});
  });
  const start = () => {
    const token = /^#link=([\w-]+)$/.exec(location.hash)?.[1];
    if (token) return acceptLink(token);
    load().catch((err) => signIn(err.status === 401 ? "" : err.message));
  };
  window.addEventListener("hashchange", start);
  start();
})();
