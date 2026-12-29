// D&R Air Duct Cleaning: confirmation email to customers.
//
// Lives in the airductworldwide@gmail.com Google account, so the emails come from that address.
// The website calls it right after an estimate request is saved (js/config.js: confirmEndpoint).
// It is separate from the leads script (google-apps-script.js): if this one ever fails,
// the lead is still saved and you still get your alert.
//
// Changing the wording: edit customerEmail_ below, Save, then
//   Deploy > Manage deployments > pencil icon > Version: New version > Deploy.

// Set to false to turn customer confirmation emails off.
const CUSTOMER_EMAIL_ON = true;

// Only these exact form answers are repeated in the email. Free text (like notes) never is,
// so nobody can use the form to send their own message to a stranger from your address.
const KNOWN_SERVICES = {
  "Air ducts": "Air duct cleaning",
  "Vent deep cleaning": "Vent deep cleaning",
  "Dryer vent": "Dryer vent cleaning",
  "HVAC system": "HVAC system cleaning",
  "Coil": "Coil cleaning",
  "Blower": "Blower cleaning",
  "Sanitizing / mold": "Sanitizing / mold",
  "Not sure": "Not sure yet (we'll help you figure it out)",
};
const KNOWN_PROPERTY = ["House", "Townhouse", "Condo / apartment", "Business", "Industrial"];
const KNOWN_TIMING = ["As soon as possible", "This week", "In the next 2 weeks", "Just want an estimate"];

function doPost(e) {
  try {
    confirmToCustomer_((e && e.parameter) || {});
  } catch (err) {
    console.error("Customer confirmation not sent: " + err.message); // shows under Executions
  }
  // Always the same answer, so it reveals nothing about who has been emailed.
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}

function confirmToCustomer_(p) {
  if (!CUSTOMER_EMAIL_ON) return;
  const to = String(p.email || "").trim().toLowerCase();
  if (to.length > 254 || !/^[a-z0-9._%+'-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(to)) return; // one plain address only
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    // Same address again within 6 hours: don't send a second copy.
    const cache = CacheService.getScriptCache();
    const seen = "confirm:" + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, to));
    if (cache.get(seen)) return;
    send_(to, customerEmail_(p));
    cache.put(seen, "1", 21600);
  } finally {
    lock.releaseLock();
  }
}

function send_(to, mail) {
  MailApp.sendEmail(to, mail.subject, mail.text, { name: "D&R Air Duct Cleaning", htmlBody: mail.html });
}

// Builds the email. Edit the wording here.
function customerEmail_(p) {
  const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const first = String(p.name || "").trim().split(/\s+/)[0];
  const name = /^[\p{L}'’-]{1,20}$/u.test(first) ? first.charAt(0).toUpperCase() + first.slice(1) : "";
  const hello = name ? "Hi " + name + "," : "Hi there,";

  const services = String(p.services || "").split(",").map((x) => KNOWN_SERVICES[x.trim()]).filter(Boolean);
  const rows = [];
  if (services.length) rows.push(["Services", services.join(", ")]);
  if (KNOWN_PROPERTY.indexOf(p.property) !== -1) rows.push(["Property", p.property]);
  if (KNOWN_TIMING.indexOf(p.timing) !== -1) rows.push(["Timing", p.timing]);

  const steps = [
    ["We contact you", "We'll call or text you shortly to set up a time that works for you."],
    ["We look at your system", "A technician comes to you, checks your system and explains what it needs."],
    ["You get your price", "The estimate is free, and you'll have the price in person before any work starts."],
  ];
  const phone = "(718) 825-9915";
  const hours = "Sun–Thu 9 AM–7 PM · Fri 9 AM–4 PM · Sat closed";
  const site = "https://airductsouthflorida.com";
  const intro = "Thank you for contacting D&R Air Duct Cleaning. We received your request for a free estimate, and we'll be in touch shortly.";
  const wrong = "Need to change something or add a detail? Just reply to this email.";

  const text = [
    hello, "", intro, "",
    ...(rows.length ? ["YOUR REQUEST", ...rows.map((r) => r[0] + ": " + r[1]), ""] : []),
    "WHAT HAPPENS NEXT", ...steps.map((s, i) => (i + 1) + ". " + s[0] + ". " + s[1]), "",
    "Want to talk now? Call or text " + phone + ".", wrong, "",
    "Daniel", "D&R Air Duct Cleaning", phone, site, hours, "",
    "You're receiving this email because a free estimate was requested with this address at airductsouthflorida.com. If that wasn't you, you can ignore it.",
  ].join("\n");

  const font = "font-family:'Source Sans 3','Segoe UI',Helvetica,Arial,sans-serif;";
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:0;background:#eef1f5;">
<div style="display:none;max-height:0;overflow:hidden;">We received your request. Here's what happens next.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef1f5;"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;background:#ffffff;border-radius:8px;${font}color:#1b2433;font-size:16px;line-height:1.55;">
<tr><td style="padding:24px 32px 20px;border-bottom:4px solid #c8102e;"><img src="${site}/images/logo.png" width="160" height="70" alt="D&amp;R Air Duct Cleaning" style="display:block;border:0;font-weight:bold;font-size:18px;color:#13284b;"></td></tr>
<tr><td style="padding:28px 32px 0;">
<h1 style="margin:0 0 16px;font-size:24px;line-height:1.25;color:#13284b;">We got your request</h1>
<p style="margin:0 0 12px;">${esc(hello)}</p>
<p style="margin:0;">${esc(intro)}</p>
</td></tr>
${rows.length ? `<tr><td style="padding:24px 32px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f9;border-radius:6px;">
<tr><td colspan="2" style="padding:16px 18px 4px;font-weight:bold;color:#13284b;">Your request</td></tr>
${rows.map((r) => `<tr><td valign="top" width="84" style="padding:4px 0 4px 18px;color:#5a6577;font-size:15px;">${esc(r[0])}</td><td valign="top" style="padding:4px 18px 4px 8px;font-size:15px;">${esc(r[1])}</td></tr>`).join("\n")}
<tr><td colspan="2" style="height:12px;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>` : ""}
<tr><td style="padding:26px 32px 0;">
<h2 style="margin:0 0 10px;font-size:18px;color:#13284b;">What happens next</h2>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${steps.map((s, i) => `<tr><td valign="top" width="30" style="padding:6px 0;font-weight:bold;color:#c8102e;font-size:18px;line-height:1.4;">${i + 1}</td><td style="padding:6px 0;"><strong>${esc(s[0])}</strong><br><span style="color:#4a5568;">${esc(s[1])}</span></td></tr>`).join("\n")}
</table></td></tr>
<tr><td style="padding:24px 32px 0;">
<table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:#c8102e;border-radius:6px;"><a href="tel:+17188259915" style="display:inline-block;padding:13px 24px;color:#ffffff;font-weight:bold;text-decoration:none;">Call or text ${phone}</a></td></tr></table>
<p style="margin:16px 0 0;">${esc(wrong)}</p>
<p style="margin:20px 0 0;">Daniel<br><strong>D&amp;R Air Duct Cleaning</strong></p>
</td></tr>
<tr><td style="padding:28px 32px 26px;"><div style="border-top:1px solid #dde2ea;padding-top:16px;font-size:13px;line-height:1.5;color:#5a6577;">
Serving Broward, Palm Beach &amp; Miami-Dade<br>${esc(hours)}<br><a href="${site}" style="color:#13284b;">airductsouthflorida.com</a>
<p style="margin:12px 0 0;">You're receiving this email because a free estimate was requested with this address at airductsouthflorida.com. If that wasn't you, you can ignore it.</p></div></td></tr>
</table></td></tr></table></body></html>`;

  return { subject: "We received your free estimate request", text: text, html: html };
}

// Select this next to "Debug" and click Run to approve Google's email permission.
// It sends a sample to this account's own inbox.
function sendTestCustomerEmail() {
  send_("airductworldwide@gmail.com", customerEmail_({
    name: "Daniel", services: "Air ducts, Dryer vent", property: "House", timing: "This week",
  }));
}
