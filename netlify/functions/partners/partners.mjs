/* The partner portal (partners.html + js/partners.js) talks to this file.
   - "team" = D&R. "partner" = a business that sends referrals. A partner only ever receives its own referrals.
   - Data is kept in Netlify's private storage. Passwords are stored scrambled (scrypt), never as typed.
   - Test copies of the site use separate storage, so testing never touches real customers. */
import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { getStore } from "../chat/lib.mjs";

const scrypt = promisify(scryptCb);

// The fingerprint of the one-time link that creates the first D&R account. The link itself is not in this file.
export const OWNER_SETUP_HASH = "49d1947e69b36e71621b2f284699f552119ce9a1cf27e01ed290e989b438f78c";

const LIVE_HOSTS = ["airductsouthflorida.com", "www.airductsouthflorida.com", "dr-airduct-cleaning.netlify.app"];
// The same script the website form uses: adds the referral to the "D&R Website Leads" sheet and emails Daniel.
const LEADS_URL = "https://script.google.com/macros/s/AKfycbxWEIlk2ZGkt4Q7Jbbkgs6Sfhd_RDOFiiZlHgd056bDY1AGgWjWceFvaHVx-ragWPYb/exec";

export const STAGES = ["new", "contacted", "estimate_booked", "estimate_done", "job_booked", "paid", "lost"];
const SERVICES = ["Air ducts", "Dryer vent", "Coil & blower", "Sanitizing or mold", "AC service", "Not sure"];
const DAY = 86400000;
const SESSION_DAYS = 30, INVITE_DAYS = 14, RESET_DAYS = 2;
const MAX_FAILS = 8, LOCK_MINUTES = 15;
const MAX_REFERRALS = 2000, MAX_EVENTS = 300;

class Problem extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
const stop = (status, message) => { throw new Problem(status, message); };

const sha = (s) => createHash("sha256").update(String(s)).digest("hex");
const newId = () => randomBytes(9).toString("hex");
const newToken = () => randomBytes(32).toString("base64url");
const text = (v, max, label) => {
  const s = typeof v === "string" ? v.trim() : "";
  if (label && !s) stop(400, `Please enter ${label}.`);
  if (s.length > max) stop(400, "That text is too long. Please shorten it.");
  return s;
};
const cleanEmail = (v, required = true) => {
  const s = text(v, 200, required ? "an email address" : "").toLowerCase();
  if (s && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) stop(400, "That email address doesn't look right.");
  return s;
};
const cleanPhone = (v, required = true) => {
  const s = text(v, 40, required ? "a phone number" : "");
  if (s && s.replace(/\D/g, "").length < 10) stop(400, "Please enter the full phone number, with area code.");
  return s;
};
const phoneKey = (p) => String(p || "").replace(/\D/g, "").slice(-10);
const isId = (v) => typeof v === "string" && /^[0-9a-f]{18}$/.test(v);

const hashPassword = async (password, salt) =>
  (await scrypt(password, salt, 32, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 })).toString("hex");
const makePassword = async (v) => {
  if (typeof v !== "string" || v.length < 10) stop(400, "Please use a password with at least 10 characters.");
  if (v.length > 200) stop(400, "That password is too long.");
  const salt = randomBytes(16).toString("hex");
  return { salt, pw: await hashPassword(v, salt) };
};
const passwordMatches = async (user, v) => {
  // Does the same work when there is no such account, so timing doesn't reveal who has one.
  const got = Buffer.from(await hashPassword(typeof v === "string" ? v.slice(0, 200) : "", user?.salt || "none"), "hex");
  return !!user?.pw && timingSafeEqual(got, Buffer.from(user.pw, "hex"));
};

export const makeApi = ({ store, now = () => Date.now(), sendLead = async () => {} }) => {
  const read = (key) => store.get(key, { type: "json" });
  const listAll = async (prefix) => {
    const { blobs } = await store.list({ prefix });
    return (await Promise.all(blobs.map((b) => read(b.key)))).filter(Boolean);
  };
  // Changes one saved record safely when two people save at the same moment.
  const change = async (key, empty, fn) => {
    for (let i = 0; i < 6; i++) {
      const cur = await store.getWithMetadata(key, { type: "json" });
      const data = cur ? cur.data : empty();
      if (!data) stop(404, "That no longer exists. Refresh the page.");
      const result = await fn(data);
      const { modified } = await store.setJSON(key, data, cur ? { onlyIfMatch: cur.etag } : { onlyIfNew: true });
      if (modified) return result;
      await new Promise((r) => setTimeout(r, 40 * (i + 1) * Math.random()));
    }
    stop(409, "Someone else was saving at the same time. Please try again.");
  };
  const getUser = (id) => (isId(id) ? read(`user/${id}`) : null);
  const changeUser = (id, fn) => (isId(id) ? change(`user/${id}`, () => null, fn) : stop(404, "Account not found."));

  /* ---------- Sign-in ---------- */
  const startSession = async (user) => {
    const token = newToken();
    await store.setJSON(`session/${sha(token)}`, { uid: user.id, sv: user.sv || 0, exp: now() + SESSION_DAYS * DAY });
    return token;
  };
  const whoIs = async (token) => {
    if (!token) return null;
    const s = await read(`session/${sha(token)}`);
    if (!s || s.exp < now()) return null;
    const u = await getUser(s.uid);
    return u && u.status === "active" && (u.sv || 0) === s.sv ? u : null;
  };
  const claimEmail = async (email, uid) => {
    const { modified } = await store.setJSON(`email/${sha(email)}`, { uid }, { onlyIfNew: true });
    if (!modified) stop(409, "There is already an account with that email. Try signing in.");
  };
  const makeLink = async (type, uid, days) => {
    const token = newToken();
    await store.setJSON(`link/${sha(token)}`, { type, uid, exp: now() + days * DAY });
    return token;
  };
  const readLink = async (token) => {
    const h = sha(typeof token === "string" ? token : "");
    const bad = "This link has expired or was already used. Ask D&R for a new one.";
    if (await read(`used/${h}`)) stop(410, bad);
    if (h === OWNER_SETUP_HASH) return { h, type: "owner" };
    const link = await read(`link/${h}`);
    if (!link || link.exp < now()) stop(410, bad);
    const user = await getUser(link.uid);
    if (!user) stop(410, bad);
    if (link.type === "invite" && user.pw) stop(410, bad);
    return { h, ...link, user };
  };
  const useLink = async (h) => {
    const { modified } = await store.setJSON(`used/${h}`, { at: now() }, { onlyIfNew: true });
    if (!modified) stop(410, "This link was already used. Ask D&R for a new one.");
  };

  /* ---------- What each side is allowed to see ---------- */
  const me = (u) => ({ id: u.id, role: u.role, name: u.name, business: u.business, email: u.email });
  const account = (u) => ({ id: u.id, role: u.role, name: u.name, business: u.business, email: u.email, phone: u.phone, status: u.status, created: u.created });
  const side = (u) => (u.role === "team" ? "team" : "partner");
  const view = (r, u) => {
    const { seen, ...rest } = r;
    return { ...rest, unread: r.lastSide !== side(u) && r.updated > (seen?.[side(u)] || 0) };
  };
  const partnerIdFor = (u, asked) => (u.role === "team" ? (isId(asked) ? asked : stop(400, "Choose a partner.")) : u.id);
  const changeReferral = (u, body, fn) => {
    const pid = partnerIdFor(u, body.partnerId);
    return change(`refs/${pid}`, () => null, async (doc) => {
      const r = doc.items.find((x) => x.id === body.id) || stop(404, "That referral no longer exists.");
      await fn(r, doc);
      return view(r, u);
    });
  };
  const log = (r, u, event) => {
    if (r.events.length >= MAX_EVENTS) stop(400, "This referral has reached its message limit.");
    r.events.push({ at: now(), by: u.name, side: side(u), ...event });
    r.updated = now();
    r.lastSide = side(u);
  };
  const details = (b) => ({
    name: text(b.name, 120, "the customer's name"),
    phone: cleanPhone(b.phone),
    email: cleanEmail(b.email, false),
    city: text(b.city, 120),
    services: (Array.isArray(b.services) ? b.services : []).filter((s) => SERVICES.includes(s)),
  });
  const sameCustomer = (doc, phone, exceptId) => {
    if (doc.items.some((x) => x.id !== exceptId && phoneKey(x.phone) === phoneKey(phone)))
      stop(409, "A customer with this phone number is already on the list.");
  };
  const teamOnly = (u) => u.role === "team" || stop(403, "Only D&R can do that.");

  /* ---------- Actions anyone can call ---------- */
  const open = {
    async signup(b) {
      const user = {
        id: newId(), role: "partner", status: "pending", created: now(), sv: 0,
        business: text(b.business, 120, "your business name"), name: text(b.name, 120, "your name"),
        phone: cleanPhone(b.phone), email: cleanEmail(b.email), ...(await makePassword(b.password)),
      };
      await claimEmail(user.email, user.id);
      await store.setJSON(`user/${user.id}`, user);
      return { body: { pending: true } };
    },

    async signin(b) {
      const email = cleanEmail(b.email);
      const failKey = `fail/${sha(email)}`;
      const fail = await read(failKey);
      if (fail && fail.n >= MAX_FAILS && now() - fail.at < LOCK_MINUTES * 60000)
        stop(429, `Too many tries. Please wait ${LOCK_MINUTES} minutes and try again.`);
      const ref = await read(`email/${sha(email)}`);
      const user = ref && (await getUser(ref.uid));
      if (!(await passwordMatches(user, b.password))) {
        await change(failKey, () => ({ n: 0, at: 0 }), (f) => {
          f.n = now() - f.at < LOCK_MINUTES * 60000 ? f.n + 1 : 1;
          f.at = now();
        });
        stop(401, "That email and password don't match.");
      }
      if (fail) await store.delete(failKey);
      if (user.status === "pending") stop(403, "Your account is waiting for D&R to approve it.");
      if (user.status !== "active") stop(403, "This account is turned off. Please contact D&R.");
      return { body: { me: me(user) }, session: await startSession(user) };
    },

    async link(b) {
      const l = await readLink(b.token);
      return { body: { type: l.type, role: l.user?.role || "team", business: l.user?.business || "", name: l.user?.name || "", phone: l.user?.phone || "", email: l.user?.email || "" } };
    },

    async accept(b) {
      const l = await readLink(b.token);
      const secret = await makePassword(b.password);
      let user;
      if (l.type === "reset") {
        await useLink(l.h);
        user = await changeUser(l.uid, (u) => { Object.assign(u, secret); u.sv = (u.sv || 0) + 1; return u; });
        await store.delete(`fail/${sha(user.email)}`);
      } else {
        const isOwner = l.type === "owner";
        const uid = isOwner ? newId() : l.uid;
        const email = cleanEmail(b.email);
        const name = text(b.name, 120, "your name");
        const phone = isOwner || l.user.role === "team" ? "" : cleanPhone(b.phone);
        await claimEmail(email, uid);
        try { await useLink(l.h); } catch (e) { await store.delete(`email/${sha(email)}`); throw e; }
        const fill = { ...secret, email, name, phone, status: "active" };
        if (isOwner) {
          user = { id: uid, role: "team", business: "D&R", created: now(), sv: 0, ...fill };
          await store.setJSON(`user/${uid}`, user);
        } else user = await changeUser(uid, (u) => Object.assign(u, fill));
      }
      if (user.status !== "active") stop(403, "Your password is saved, but this account is not active. Please contact D&R.");
      return { body: { me: me(user) }, session: await startSession(user) };
    },
  };

  /* ---------- Actions that need a signed-in account ---------- */
  const signedIn = {
    async load(b, u) {
      if (u.role !== "team") {
        const doc = await read(`refs/${u.id}`);
        return { me: me(u), referrals: (doc?.items || []).map((r) => view(r, u)) };
      }
      const [users, docs] = await Promise.all([listAll("user/"), listAll("refs/")]);
      return { me: me(u), accounts: users.map(account), referrals: docs.flatMap((d) => d.items.map((r) => view(r, u))) };
    },

    async add(b, u, later) {
      const pid = partnerIdFor(u, b.partnerId);
      const partner = pid === u.id ? u : await getUser(pid);
      if (!partner || partner.role !== "partner") stop(404, "Partner not found.");
      if (b.consent !== true) stop(400, "Please confirm the customer is OK with D&R contacting them.");
      const r = { id: newId(), partnerId: pid, ...details(b), stage: "new", created: now(), events: [], seen: {} };
      const note = text(b.note, 2000);
      log(r, u, { type: "created" });
      if (note) log(r, u, { type: "note", text: note });
      await change(`refs/${pid}`, () => ({ items: [] }), (doc) => {
        sameCustomer(doc, r.phone);
        if (doc.items.length >= MAX_REFERRALS) stop(400, "This list is full. Please contact D&R.");
        doc.items.push(r);
      });
      // Referrals typed in by D&R don't need an email to D&R.
      if (u.role === "partner") later(sendLead({
        name: r.name, phone: r.phone, email: r.email, city: r.city, services: r.services.join(", "), notes: note,
        tags: `partner referral: ${partner.business}`, source_page: "partner portal", submitted_at: new Date(now()).toISOString(),
      }));
      return { referral: view(r, u) };
    },

    async edit(b, u) {
      const d = details(b);
      return { referral: await changeReferral(u, b, (r, doc) => {
        sameCustomer(doc, d.phone, r.id);
        Object.assign(r, d);
        log(r, u, { type: "edited" });
      }) };
    },

    async stage(b, u) {
      if (!STAGES.includes(b.stage)) stop(400, "Choose a step.");
      return { referral: await changeReferral(u, b, (r) => {
        if (r.stage === b.stage) return;
        log(r, u, { type: "stage", from: r.stage, stage: b.stage });
        r.stage = b.stage;
      }) };
    },

    async note(b, u) {
      const t = text(b.text, 2000, "a message");
      return { referral: await changeReferral(u, b, (r) => log(r, u, { type: "note", text: t })) };
    },

    async seen(b, u) {
      return { referral: await changeReferral(u, b, (r) => { r.seen = { ...r.seen, [side(u)]: now() }; }) };
    },

    async remove(b, u) {
      teamOnly(u);
      const pid = partnerIdFor(u, b.partnerId);
      await change(`refs/${pid}`, () => null, (doc) => { doc.items = doc.items.filter((x) => x.id !== b.id); });
      return { ok: true };
    },

    // Creates a partner (or D&R teammate) and a private link for them to set their own password.
    async invite(b, u) {
      teamOnly(u);
      const team = b.role === "team";
      const user = {
        id: newId(), role: team ? "team" : "partner", status: "invited", created: now(), sv: 0, email: "",
        business: team ? "D&R" : text(b.business, 120, "the business name"),
        name: text(b.name, 120, team ? "their name" : ""), phone: cleanPhone(b.phone, false),
      };
      await store.setJSON(`user/${user.id}`, user);
      return { account: account(user), token: await makeLink("invite", user.id, INVITE_DAYS), days: INVITE_DAYS };
    },

    async newlink(b, u) {
      teamOnly(u);
      const target = (await getUser(b.uid)) || stop(404, "Account not found.");
      const type = target.pw ? "reset" : "invite";
      const days = type === "reset" ? RESET_DAYS : INVITE_DAYS;
      return { token: await makeLink(type, target.id, days), days, type };
    },

    async status(b, u) {
      teamOnly(u);
      if (!["active", "off"].includes(b.status)) stop(400, "Unknown status.");
      if (b.uid === u.id) stop(400, "You can't turn off your own account.");
      return { account: account(await changeUser(b.uid, (x) => {
        if (!x.pw) stop(400, "This person hasn't set up their account yet.");
        x.status = b.status;
        if (b.status === "off") x.sv = (x.sv || 0) + 1; // signs them out everywhere
        return x;
      })) };
    },
  };

  const cookie = (token, maxAge) => `dr_partner=${token}; Path=/api/partners; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;

  return async (req, later = () => {}) => {
    const headers = { "cache-control": "no-store" };
    const reply = (status, body, extra = {}) => Response.json(body, { status, headers: { ...headers, ...extra } });
    if (req.method !== "POST") return reply(405, { error: "POST only" });
    if (req.headers.get("origin") !== new URL(req.url).origin) return reply(403, { error: "Not allowed." });
    try {
      const raw = await req.text();
      let body = null;
      try { if (raw.length < 20000) body = JSON.parse(raw); } catch {}
      if (!body || typeof body !== "object") stop(400, "Bad request.");
      const token = /(?:^|;\s*)dr_partner=([\w-]+)/.exec(req.headers.get("cookie") || "")?.[1];

      if (Object.hasOwn(open, body.action)) {
        const out = await open[body.action](body);
        return reply(200, out.body, out.session ? { "set-cookie": cookie(out.session, SESSION_DAYS * 86400) } : {});
      }
      if (body.action === "signout") {
        if (token) await store.delete(`session/${sha(token)}`);
        return reply(200, { ok: true }, { "set-cookie": cookie("", 0) });
      }
      if (!Object.hasOwn(signedIn, body.action)) stop(400, "Bad request.");
      const user = (await whoIs(token)) || stop(401, "Please sign in.");
      return reply(200, await signedIn[body.action](body, user, later));
    } catch (err) {
      if (err instanceof Problem) return reply(err.status, { error: err.message });
      console.error("partners:", err?.name, err?.message);
      return reply(500, { error: "Something went wrong. Please try again." });
    }
  };
};

export default (req, context) => {
  const live = LIVE_HOSTS.includes(new URL(req.url).hostname);
  const api = makeApi({
    store: getStore({ name: live ? "partners" : "partners-test", consistency: "strong" }),
    sendLead: async (lead) => {
      if (!live) return;
      try {
        const res = await fetch(LEADS_URL, { method: "POST", body: new URLSearchParams(lead) });
        if (!res.ok) console.error("partners: lead email failed", res.status);
      } catch (err) { console.error("partners: lead email failed", err?.name); }
    },
  });
  return api(req, (promise) => context.waitUntil(promise));
};

export const config = {
  path: "/api/partners",
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
