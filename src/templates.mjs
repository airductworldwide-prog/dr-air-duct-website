import { business, services, faqs, cities, about, whyUs, team, careers, aboutPage, reviews, extraCityPages, analytics, servicesGuide, estimateInfo } from "./data.mjs";

// Changes on every rebuild so browsers always load the newest CSS and JS.
const V = Date.now().toString(36);

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ---------- Icons (inline SVG, one stroke style) ---------- */
const icon = {
  phone: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>`,
  duct: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h12a4 4 0 0 1 4 4v10"/><path d="M3 12h10a2 2 0 0 1 2 2v7"/><path d="M6 9.5h4M6 14.5"/></svg>`,
  fan: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2"/><path d="M12 10c0-4 1-7 4-7 2 0 3 2 2 4l-4 3"/><path d="M14 12c4 0 7 1 7 4 0 2-2 3-4 2l-3-4"/><path d="M12 14c0 4-1 7-4 7-2 0-3-2-2-4l4-3"/><path d="M10 12c-4 0-7-1-7-4 0-2 2-3 4-2l3 4"/></svg>`,
  flame: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 1-6 1-9z"/></svg>`,
  grille: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h10M7 12h10M7 15h10"/></svg>`,
  check: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>`,
  star: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  clipboard: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 11h6M9 15h4"/></svg>`,
  unit: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="14" r="4"/><path d="M8 7h8"/></svg>`,
  snow: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M4 7l16 10M20 7L4 17M9 3l3 3 3-3M9 21l3-3 3 3"/></svg>`,
  spray: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 9h6v12H9z"/><path d="M10 9V6h4v3M14 6h3M19 4v.01M19 7v.01M21 5.5v.01"/></svg>`,
  tag: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/></svg>`,
  camera: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>`,
  home: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,
  arrowLeft: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,
};

/* ---------- Logo (transparent PNGs from /logo, resized into /images) ---------- */
const wordmark = (base) => `
  <a class="brand" href="${base}index.html">
    <img class="brand__logo" src="${base}images/logo-header.png" alt="${esc(business.name)} home" width="520" height="222">
  </a>`;

/* ---------- The estimate form's own page: every estimate button goes here ---------- */
export const estimateUrl = (base) => `${base}free-estimate.html`;

/* ---------- Google Analytics 4 (added once per page, only when a Measurement ID is set) ---------- */
const gaTag = () => {
  const id = (analytics.measurementId || "").trim();
  if (!/^G-[A-Z0-9]+$/.test(id)) return "";
  const aw = /^AW-\d+$/.test(analytics.googleAdsId || "") ? analytics.googleAdsId : "";
  // Google Ads only recognizes its tag when the Ads ID (AW-...) is the one that loads it,
  // so it goes first and Analytics is added with a second "config" line. Keep this order.
  const ads = aw
    ? `window.DR_ADS={lead:"${analytics.adsLeadLabel ? `${aw}/${analytics.adsLeadLabel}` : ""}",call:"${analytics.adsCallLabel ? `${aw}/${analytics.adsCallLabel}` : ""}"};`
    : "";
  return `<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${aw || id}"></script>
<script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
if(!window.__drGa){window.__drGa=1;
gtag('js', new Date());
${aw ? `gtag('config', '${aw}');\n` : ""}gtag('config', '${id}');
${ads}}
</script>
`;
};

/* ---------- Head / header / footer ---------- */
export const head = ({ title, description, base, canonicalPath, extra = "" }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#0B1B36">
${gaTag()}<link rel="icon" type="image/png" href="${base}images/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&family=Montserrat:wght@600..800&family=Oswald:wght@700&display=swap" rel="stylesheet">
<link rel="preconnect" href="https://cdn.fontshare.com" crossorigin>
<link href="https://api.fontshare.com/v2/css?f[]=ranade@500,700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${base}css/styles.css?v=${V}">
${extra}<script>document.documentElement.classList.add("js");setTimeout(function(){if(!window.__drMotion)document.documentElement.classList.add("motion-off")},3000);</script>
<script type="application/ld+json">${JSON.stringify({
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  name: business.name,
  url: "https://airductsouthflorida.com/",
  logo: "https://airductsouthflorida.com/images/logo.png",
  image: "https://airductsouthflorida.com/work/supply-duct-before.jpg",
  telephone: business.phoneHref,
  email: business.email,
  areaServed: cities.map((c) => `${c.name}, FL`),
  slogan: business.tagline,
  sameAs: [business.facebook, business.instagram],
})}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>`;

// Header: phone and estimate on the left, logo in the middle, Menu on the right.
// Menu opens the full-screen panel (styles: "Full-screen menu" in styles.css, motion: top of js/main.js).
/* Phones and tablets: a small centred header whose button opens a card under it (js/main.js, "Header" in css/styles.css) */
const phoneMenu = ({ base, places, current }) => {
  const roll = (label) => `<span data-dd-roll>${label}</span>`;
  const item = (href, label, key, extra = "") => `<li><a class="dd-link" href="${href}" data-dd-link${key && current === key ? ' aria-current="page"' : ""}>${roll(label)}${extra}</a></li>`;
  return `<nav class="dd" data-dd aria-label="Main">
    <div class="dd-column">
      <div class="dd-header">
        <div class="dd-bar">
          ${wordmark(base)}
          <a class="btn btn--primary dd-cta" href="${estimateUrl(base)}">Free Estimate</a>
        </div>
        <button class="dd-trigger" type="button" data-dd-trigger aria-expanded="false" aria-controls="dd-panel" aria-label="Open menu">
          <span class="dd-trigger-fill"></span><span class="dd-line dd-line-1"></span><span class="dd-line dd-line-2"></span><span class="dd-line dd-line-3"></span>
        </button>
      </div>
      <div class="dd-backdrop" data-dd-backdrop></div>
      <div class="dd-panel" id="dd-panel" data-dd-panel inert>
        <p class="dd-note">Menu</p>
        <ul class="dd-list dd-list-main">
          ${item(`${base}services.html`, "Services", "services")}
          ${item(`${base}our-work.html`, "Our Work", "our-work")}
          ${item(`${base}about.html`, "About Us", "about")}
          <li>
            <button class="dd-link" type="button" data-dd-cities aria-expanded="false" aria-controls="dd-cities">${roll("Locations")}${icon.chevron}</button>
            <ul class="dd-cities" id="dd-cities">
              ${places.map((c) => `<li><a href="${base}locations/${c.slug}.html" data-dd-link${c.slug === current ? ' aria-current="page"' : ""}>${esc(c.name)}</a></li>`).join("")}
            </ul>
          </li>
          ${item(`${base}index.html#faq`, "FAQ")}
          ${item(`${base}careers.html`, "Careers", "careers", '<span class="nav__badge">Hiring</span>')}
        </ul>
        <div class="dd-rule"></div>
        <div class="dd-group">
          <p class="dd-note">Get in touch</p>
          <ul class="dd-list dd-list-side">
            ${item(`tel:${business.phoneHref}`, `Call ${business.phoneDisplay}`)}
            ${item(`mailto:${business.email}`, business.email)}
            ${item(business.instagram, "Instagram")}
            ${item(business.facebook, "Facebook")}
          </ul>
        </div>
        <div class="dd-foot"><a class="btn btn--primary btn--wide" href="${estimateUrl(base)}" data-dd-link>Free Estimate</a></div>
      </div>
    </div>
  </nav>`;
};

export const header = ({ base, current = "" }) => {
  const places = [...cities, ...extraCityPages].sort((a, b) => a.name.localeCompare(b.name));
  const inCity = places.some((c) => c.slug === current);
  const link = (href, label, key) => `<li><a href="${href}"${key && current === key ? ' aria-current="page"' : ""}>${label}</a></li>`;
  return `
<header class="site-header${current === "" ? " site-header--home" : ""}">
  ${wordmark(base)}
  <nav class="nav" id="site-nav" aria-label="Main">
    <ul class="nav__list">
      ${link(`${base}services.html`, "Services", "services")}
      ${link(`${base}our-work.html`, "Our Work", "our-work")}
      ${link(estimateUrl(base), "Free Estimate", "free-estimate")}
    </ul>
    <ul class="nav__list">
      ${link(`${base}about.html`, "About Us", "about")}
      <li class="nav__drop">
        <button class="nav__drop-btn" type="button" aria-expanded="false" aria-controls="loc-menu"${inCity ? ' aria-current="true"' : ""}>Locations ${icon.chevron}</button>
        <ul class="nav__menu" id="loc-menu">
          ${places.map((c) => link(`${base}locations/${c.slug}.html`, esc(c.name), c.slug)).join("")}
        </ul>
      </li>
      ${link(`${base}index.html#faq`, "FAQ")}
      ${link(`${base}careers.html`, 'Careers <span class="nav__badge">Hiring</span>', "careers")}
    </ul>
  </nav>
  ${phoneMenu({ base, places, current })}
</header>`;
};

export const footer = ({ base }) => `
<section class="closing" aria-labelledby="closing-title">
  <div class="wrap closing__row">
    <div>
      <h2 id="closing-title">Wouldn't you prefer cleaner air?</h2>
      <p>Book a free estimate. A technician looks at your system and gives you the price in person.</p>
    </div>
    <div class="closing__actions">
      <a class="btn btn--primary btn--lg" href="${estimateUrl(base)}">Get a free estimate</a>
      <a class="closing__phone" href="tel:${business.phoneHref}">${icon.phone}<span><small>Or call us</small>${business.phoneDisplay}</span></a>
    </div>
  </div>
</section>
<footer class="foot" data-foot>
  <div class="foot__panel" data-foot-panel>
    <div class="foot__brand">${wordmark(base)}</div>
    <div class="foot__social">
      <a href="${business.instagram}" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></a>
      <a href="${business.facebook}" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 3h-2.5A4.5 4.5 0 0 0 10 7.5V10H7v4h3v7h4v-7h3l1-4h-4V7.5a1 1 0 0 1 1-1h2z"/></svg></a>
    </div>
    <div class="foot__item foot__visit">
      <h2>${business.address.length ? "Visit" : "Service area"}</h2>
      <p>${(business.address.length ? business.address : business.serviceArea).map(esc).join("<br>")}</p>
    </div>
    <div class="foot__item foot__hours">
      <h2>Hours</h2>
      <dl>${business.hoursTable.map(([day, time]) => `<dt>${esc(day)}</dt><dd>${esc(time)}</dd>`).join("")}</dl>
    </div>
    <div class="foot__item foot__contact">
      <h2>Contact</h2>
      <a href="tel:${business.phoneHref}">${business.phoneDisplay}</a>
      <a href="mailto:${business.email}">${business.email}</a>
    </div>
    <div class="foot__reviews">
      <div class="foot__stars" role="img" aria-label="5 out of 5 stars">${icon.star.repeat(5)}</div>
      <div class="foot__quotes" data-foot-quotes>${reviews.map((r, i) => `<figure${i ? "" : ' class="is-on"'}><blockquote>&ldquo;${esc(r.text)}&rdquo;</blockquote><figcaption>${esc(r.name)} · Google review</figcaption></figure>`).join("")}</div>
      <a class="foot__all" href="${business.googleProfile}" target="_blank" rel="noopener">Read all reviews on Google <span aria-hidden="true">&rarr;</span></a>
    </div>
  </div>
  <div class="foot__legal">
    <p>&copy; <span data-year>2026</span> ${esc(business.name)}${business.license ? ` · License #${esc(business.license)}` : ""}</p>
    <p>${esc(business.region)}${business.since ? ` · Since ${esc(business.since)}` : ""}</p>
  </div>
</footer>
<script src="${base}js/config.js?v=${V}"></script>
<script src="${base}js/main.js?v=${V}" defer></script>
<script src="${base}js/chat.js?v=${V}" data-phone="${esc(business.phoneDisplay)}" data-tel="${business.phoneHref}" defer></script>
</body>
</html>`;

/* Answer chips (job application form) */
const chip = (name, value, label, type = "checkbox") =>
  `<label class="chip"><input type="${type}" name="${name}" value="${esc(value)}"><span>${esc(label)}</span></label>`;

/* ---------- Estimate starter: ZIP code, then on to the full form (free-estimate.html) ---------- */
export const quoteForm = ({ base, city = null }) => `
<form class="quote" id="quote" action="${estimateUrl(base)}" method="get" aria-labelledby="quote-title">
  ${business.googleRating ? `<a class="quote__rating" href="${business.googleProfile}" target="_blank" rel="noopener"><span class="quote__stars" aria-hidden="true">★★★★★</span> ${esc(business.googleRating)} on Google <span aria-hidden="true">·</span> <u>Read our reviews</u></a>` : ""}
  <h2 class="quote__title" id="quote-title">Get Your Free Estimate${city ? ` in ${esc(city.name)}` : ""}</h2>
  <p class="quote__lead">Answer a few quick questions. It takes about a minute.</p>
  <div class="field">
    <label class="field__label" for="zip">Your ZIP code</label>
    <input id="zip" name="zip" inputmode="numeric" autocomplete="postal-code" maxlength="5" pattern="[0-9]{5}" title="5-digit ZIP code">
  </div>
  <div class="quote__nav"><button type="submit" class="btn btn--primary btn--wide">Start my free estimate</button></div>
  <p class="quote__call">Or call us now <a href="tel:${business.phoneHref}">${business.phoneDisplay}</a></p>
</form>`;

/* ---------- Shared sections ---------- */
export const servicesSection = ({ base = "" } = {}) => {
  const [estimate, ...rest] = services;
  return `
<section class="section" id="services" aria-labelledby="services-title">
  <div class="wrap">
    <div class="section__head">
      <p class="eyebrow">What we do</p>
      <h2 id="services-title">Services</h2>
      <p class="lede">Prices depend on your home and your system, so our technician gives you the price in person.</p>
      <p class="svc-guide-link"><a href="${base}services.html">Not sure what you need? See what each service fixes ${icon.chevron}</a></p>
    </div>
    <div class="estimate-note">
      <h3>${esc(estimate.title)}</h3>
      ${estimate.benefit ? `<p class="svc-benefit"><strong>What you get:</strong> ${esc(estimate.benefit)}</p>` : ""}
      <p>${esc(estimate.body)}</p>
      <a class="btn btn--primary" href="${estimateUrl(base)}">Get a free estimate</a>
    </div>
    <ul class="svc-list">
      ${rest
        .map(
          (s) => {
            const d = servicesGuide.details[s.title] || {};
            const media = d.photo
              ? `<a class="svc-list__photo" href="${base}services.html#${d.id}" tabindex="-1" aria-hidden="true"><img src="${base}${d.photo}" alt="" loading="lazy"></a>`
              : `<span class="svc-list__icon">${icon[s.icon]}</span>`;
            return `<li${d.photo ? ' class="svc-list__item--photo"' : ""}>
        ${media}
        <div><h3>${esc(s.title)}</h3>${s.benefit ? `<p class="svc-benefit"><strong>What you get:</strong> ${esc(s.benefit)}</p>` : ""}<p>${esc(s.body)}</p></div>
      </li>`;
          }
        )
        .join("")}
    </ul>
  </div>
</section>`;
};

const portrait = (base, p, cls = "") => `<div class="portrait ${cls}">
  ${
    p.photo
      ? `<img src="${base}${p.photo}" alt="${esc(p.name)}, ${esc(p.role)} at D&amp;R Air Duct Cleaning" loading="lazy"${p.photoFocus ? ` style="object-position: ${esc(p.photoFocus)}"` : ""}>`
      : `<span class="portrait__mono" aria-hidden="true">${esc(p.name.charAt(0))}</span>`
  }
</div>`;

// Home page: who we are and the team together, with a link to the About page
export const aboutSection = ({ base }) => `
<section class="section" id="about" aria-labelledby="about-title">
  <div class="wrap about">
    <div class="about__copy">
      <p class="eyebrow">Who we are</p>
      <h2 id="about-title">${esc(about.title)}</h2>
      ${about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      <h3>${esc(team.title)}</h3>
      <p>${esc(team.intro)}</p>
      <a class="btn btn--primary" href="${base}about.html">More about us</a>
    </div>
    <ul id="team" class="owner-cards${team.people.length === 1 ? " owner-cards--solo" : ""}">
      ${team.people
        .map(
          (p) => `<li>
        <a class="owner-card" href="${base}about.html#${p.name.toLowerCase()}">
          ${portrait(base, p)}
          <span class="owner-card__body"><strong>${esc(p.name)}</strong><span>${esc(p.role)}</span>${team.people.length === 1 ? `<em class="owner-card__bio">${esc(p.bio[0])}</em><em class="owner-card__bio">${esc(p.bio[1] || "")}</em><b class="owner-card__more">Read more about ${esc(p.name)} &rarr;</b>` : ""}</span>
        </a>
      </li>`
        )
        .join("")}
    </ul>
    <ul class="about__points">${about.points.map((p) => `<li>${icon.check}${esc(p)}</li>`).join("")}</ul>
  </div>
</section>`;

export const aboutPageBody = ({ base }) => `
${pageHero({ base, eyebrow: "About us", crumb: "About Us", title: esc(aboutPage.heading), lede: esc(aboutPage.lede) })}
<section class="section letter" aria-labelledby="letter-title">
  <div class="wrap letter__grid">
    <div class="letter__copy">
      <h2 id="letter-title" class="letter__title">Know who you're <em>working with.</em></h2>
      ${aboutPage.founder.letter.map((s) => `<p>${esc(s)}</p>`).join("")}
      <p class="letter__sign">${esc(aboutPage.founder.name)}, ${esc(aboutPage.founder.title)}</p>
    </div>
  </div>
</section>
<section class="section section--gray" aria-labelledby="story-title">
  <div class="wrap story">
    <div class="story__head">
      <p class="eyebrow">Who we are</p>
      <h2 id="story-title">${esc(aboutPage.storyTitle)}</h2>
    </div>
    <div class="story__copy">
      ${aboutPage.story.map((s) => `<p>${esc(s)}</p>`).join("")}
    </div>
  </div>
</section>
<section class="section section--gray" id="team" aria-labelledby="owners-title">
  <div class="wrap">
    <div class="section__head section__head--center">
      <p class="eyebrow">The owner</p>
      <h2 id="owners-title">${esc(team.title)}</h2>
      <p class="lede">${esc(team.intro)}</p>
    </div>
    <div class="founders${team.people.length === 1 ? " founders--solo" : ""}">
      ${team.people
        .map(
          (p) => `<article class="founder" id="${p.name.toLowerCase()}" aria-labelledby="f-${p.name.toLowerCase()}">
        ${portrait(base, p, "founder__photo")}
        <div class="founder__body">
          <p class="founder__role">${esc(p.role)}</p>
          <h3 id="f-${p.name.toLowerCase()}">${esc(p.name)}</h3>
          ${p.bio.map((b) => `<p>${esc(b)}</p>`).join("")}
          <dl class="founder__facts">
            ${p.facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join("")}
          </dl>
        </div>
      </article>`
        )
        .join("")}
    </div>
  </div>
</section>
<section class="section" aria-labelledby="commit-title">
  <div class="wrap">
    <div class="section__head">
      <p class="eyebrow">How we work</p>
      <h2 id="commit-title">What you can expect from us</h2>
    </div>
    <ol class="commitments">
      ${whyUs.map((w, i) => `<li><span class="commitments__num">${String(i + 1).padStart(2, "0")}</span><h3>${esc(w.title)}</h3><p>${esc(w.body)}</p></li>`).join("")}
    </ol>
  </div>
</section>`;

export const whyUsSection = () => `
<section class="section section--paper" id="why-us" aria-labelledby="why-title">
  <div class="wrap">
    <div class="section__head section__head--center">
      <h2 id="why-title">Why choose D&amp;R?</h2>
      <p class="lede">Careful work, a price before we start, and photo proof of what you paid for.</p>
    </div>
    <ul class="why-grid">
      ${whyUs
        .map(
          (w) => `<li class="why">
        <span class="why__icon">${icon[w.icon]}</span>
        <h3>${esc(w.title)}</h3>
        <p>${esc(w.body)}</p>
      </li>`
        )
        .join("")}
    </ul>
  </div>
</section>`;

/* ---------- Inner page header ---------- */
export const pageHero = ({ base, eyebrow, title, lede, crumb, actions = "" }) => `
<section class="page-hero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${base}index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">${crumb}</span></nav>
    <p class="eyebrow eyebrow--light">${eyebrow}</p>
    <h1>${title}</h1>
    <p class="lede">${lede}</p>
    ${actions}
  </div>
</section>`;

/* ---------- Our Work: built from the files in /work ---------- */
const baSlider = (base, item, i) => `<figure class="ba">
  <div class="ba__frame" style="--pos:50%">
    <img class="ba__before" src="${base}${item.before}" alt="${esc(item.label)} before cleaning" loading="lazy">
    <div class="ba__after"><img src="${base}${item.after}" alt="${esc(item.label)} after cleaning" loading="lazy"></div>
    <span class="ba__tag ba__tag--before">Before</span>
    <span class="ba__tag ba__tag--after">After</span>
    <span class="ba__handle" aria-hidden="true"></span>
    <input class="ba__range" type="range" min="0" max="100" value="50" aria-label="Compare before and after: ${esc(item.label)}" id="ba-${i}">
  </div>
  <figcaption>${esc(item.label)}</figcaption>
</figure>`;

const photoCard = (base, item, tag = "") => `<figure class="work-photo">
  <div class="work-photo__frame">
    <img src="${base}${item.src}" alt="${esc(item.label)}" loading="lazy">
    ${tag ? `<span class="ba__tag ba__tag--before">${tag}</span>` : ""}
  </div>
  <figcaption>${esc(item.label)}</figcaption>
</figure>`;

const videoCard = (base, item) => `<figure class="work-video">
  <video src="${base}${item.src}#t=0.1" controls muted playsinline preload="metadata" aria-label="${esc(item.label)}"></video>
  <figcaption>${esc(item.label)}</figcaption>
</figure>`;

export const workPage = ({ base, work }) => `
${pageHero({ base, eyebrow: "Our work", crumb: "Our Work", title: "Photos and videos from real jobs", lede: "This is what we find inside South Florida AC systems, and what they look like when we're done." })}
${
  work.pairs.length
    ? `<section class="section" aria-labelledby="ba-title">
  <div class="wrap">
    <div class="section__head"><h2 id="ba-title">Before &amp; after</h2><p class="lede">Drag the handle to compare.</p></div>
    <div class="ba-grid">${work.pairs.map((p, i) => baSlider(base, p, i)).join("")}</div>
  </div>
</section>`
    : ""
}
${
  work.videos.length
    ? `<section class="section section--gray" aria-labelledby="vid-title">
  <div class="wrap">
    <div class="section__head"><h2 id="vid-title">Videos from the job</h2><p class="lede">Straight from our phones, inside real South Florida homes.</p></div>
    <div class="video-grid">${work.videos.map((v) => videoCard(base, v)).join("")}</div>
  </div>
</section>`
    : ""
}
${
  work.befores.length || work.photos.length
    ? `<section class="section" aria-labelledby="photo-title">
  <div class="wrap">
    <div class="section__head"><h2 id="photo-title">Photos from the job</h2></div>
    <div class="photo-grid">${[
      ...work.befores.map((p) => photoCard(base, p, "Before")),
      ...work.photos.map((p) => photoCard(base, p)),
    ].join("")}</div>
  </div>
</section>`
    : ""
}
<section class="section section--dark work-quote" aria-labelledby="quote-title">
  <div class="wrap work-quote__grid">
    <div>
      <h2>Want your system to look like this?</h2>
      <p class="lede">Book a free estimate. Our technician gives you the price in person.</p>
    </div>
    ${quoteForm({ base })}
  </div>
</section>`;

export const workTeaser = ({ base, work }) => {
  const thumbs = [...work.pairs.map((p) => ({ src: p.before, label: p.label })), ...work.befores, ...work.photos].slice(0, 3);
  if (!thumbs.length) return "";
  return `<section class="section" aria-labelledby="teaser-title">
  <div class="wrap">
    <div class="section__head teaser__head">
      <div><h2 id="teaser-title">See our work</h2><p class="lede">Photos and videos from real jobs around South Florida.</p></div>
      <a class="btn btn--primary" href="${base}our-work.html">See all photos &amp; videos</a>
    </div>
    <div class="photo-grid">${thumbs.map((t) => photoCard(base, t)).join("")}</div>
  </div>
</section>`;
};

export const processSection = ({ base }) => `
<section class="section" aria-labelledby="process-title">
  <div class="wrap process">
    <div class="process__photo">
      <img src="${base}images/tech-grille.jpg" alt="D&R technician removing a ceiling vent grille" width="896" height="1010" loading="lazy">
    </div>
    <div>
      <h2 id="process-title">How it works</h2>
      <ol class="steps">
        <li><h3>Request a free estimate</h3><p>Answer a few questions about your home, or call us. We'll set up a time that works for you.</p></li>
        <li><h3>Pick a time</h3><p>Choose a day that works for you. We'll confirm by text the day before and when we're on the way.</p></li>
        <li><h3>We clean, you check</h3><p>We protect your floors, clean the full system, and walk you through the before-and-after before we leave.</p></li>
      </ol>
      <a class="btn btn--primary" href="${estimateUrl(base)}">Book my free estimate</a>
    </div>
  </div>
</section>`;

const googleG = `<svg class="g-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2-1.9 3.2-4.7 3.2-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7.1H2.1a11 11 0 0 0 0 9.9z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>`;

const reviewCard = (r) => `<li class="review">
        ${r.stars ? `<span class="review__stars" role="img" aria-label="${r.stars} out of 5 stars">${icon.star.repeat(r.stars)}</span>` : ""}
        <p class="review__headline">&ldquo;${esc(r.headline)}&rdquo;</p>
        <details><summary>Read full review${icon.chevron}</summary><blockquote>${esc(r.text)}</blockquote></details>
        <p class="review__who"><strong>${esc(r.name)}</strong><small>${esc(r.context)}</small></p>
      </li>`;

export const reviewsSection = () => `
<section class="section section--warm" id="reviews" aria-labelledby="reviews-title">
  <div class="wrap">
    <div class="reviews__head">
      <div>
        <p class="eyebrow">Reviews</p>
        <h2 id="reviews-title">Don't take our word for it</h2>
      </div>
      <p class="reviews__source">${googleG}<span><strong>5.0 <span class="review__stars" aria-hidden="true">${icon.star.repeat(5)}</span></strong>5-star rated on Google</span></p>
      ${business.reviewLink ? `<a class="btn" href="${business.reviewLink}" target="_blank" rel="noopener">${googleG}Leave us a review</a>` : ""}
    </div>
    <ul class="reviews">
      ${reviews.map(reviewCard).join("")}
    </ul>
  </div>
</section>`;

export const faqSection = (extra = []) => `
<section class="section" id="faq" aria-labelledby="faq-title">
  <div class="wrap faq">
    <div><p class="eyebrow">FAQ</p><h2 id="faq-title">Questions we hear a lot</h2></div>
    <div class="faq__list">
      ${[...extra, ...faqs]
        .map((f) => `<details><summary>${esc(f.q)}${icon.chevron}</summary><p>${esc(f.a)}</p></details>`)
        .join("")}
    </div>
  </div>
</section>`;

export const areaSection = ({ base, exclude = null, extra = [] }) => `
<section class="section section--gray" id="service-area" aria-labelledby="area-title">
  <div class="wrap area">
    <div>
      <p class="eyebrow">Service area</p>
      <h2 id="area-title">${exclude ? "We also serve" : "Where we work"}</h2>
      <p class="lede">We clean homes and businesses across ${esc(business.serviceArea.join(" "))}. Pick your city for local details and a free estimate.</p>
      <ul class="area__cities">
        ${[...cities, ...extra]
          .filter((c) => c.slug !== exclude)
          .map(
            (c) => `<li><a href="${base}locations/${c.slug}.html">
          ${icon.pin}<span><strong>${esc(c.name)}</strong><small>${esc(c.county)}</small></span>${icon.chevron}
        </a></li>`
          )
          .join("")}
      </ul>
      <p class="area__more">${(() => { const more = ["Pembroke Pines", "Coral Springs", "Plantation", "Davie", "Pompano Beach", "Deerfield Beach"].filter((n) => !extra.some((c) => c.name === n)); return more.length ? `Also serving ${more.join(", ")} and nearby cities.` : "We also serve nearby cities."; })()} Not sure if we cover you? Put your ZIP code in the estimate form.</p>
    </div>
    <div class="area__map">
      <iframe title="Map of the D&amp;R service area in South Florida" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps?q=Fort+Lauderdale,+FL&z=9&output=embed"></iframe>
    </div>
  </div>
</section>`;

/* ---------- Homepage hero (css/hero.css, js/hero.js) ---------- */
// These sections used to be on the homepage: old links such as /#quote are sent to their own pages.
const movedSections = Object.entries({ quote: "free-estimate.html", "how-air-moves": "how-your-ac-works.html", "every-service": "services.html#every-service" });
export const homeHeroHead = ({ base }) => `<script>(${JSON.stringify([...movedSections, ...Object.values(servicesGuide.details).map((d) => [d.id, `services.html#${d.id}`])])}).forEach(function(m){if(location.hash==="#"+m[0]){var u=m[1].split("#");location.replace("${base}"+u[0]+location.search+(u[1]?"#"+u[1]:""))}})</script>
<link rel="preload" as="image" href="${base}images/hero-technician.jpg?v=${V}">
<link rel="stylesheet" href="${base}css/hero.css?v=${V}">
`;

/* Hero collage: [file in images/collage, height at 440 wide]. js/hero.js shuffles them on every visit,
   keeping "work-" photos (crew and machines) spread evenly between the "dirty-" ones. */
const heroCollage = [
  [["dirty-supply-duct", 440], ["work-ceiling-grille", 440], ["dirty-supply-vent", 587], ["dirty-duct-debris", 587], ["work-machine", 587], ["dirty-duct-run", 587]],
  [["dirty-air-handler", 440], ["work-ceiling-vent", 440], ["dirty-dryer-lint", 587], ["dirty-coil", 587], ["work-hepa-vacuum", 587], ["dirty-duct-line", 587]],
  [["dirty-blower-wheel", 587], ["work-vacuum-hose", 440], ["dirty-dryer-line", 587], ["dirty-duct-buildup", 587], ["work-air-handler", 587], ["dirty-ceiling-vent", 587]],
];
export const homeHero = ({ base, lines, heading, body }) => `
<section class="hx" data-hero-expand>
  <div class="hx-track">
    <div class="hx-wrap">
      <svg class="hx-note hx-note-a" data-note viewBox="0 0 176 118" aria-hidden="true">
        <path data-draw d="M4 24L23 7l20 16"/><path data-draw d="M9 21c0 8-1 14 0 21 10 1 20 0 29 0 1-7 0-14 0-22"/><path data-draw d="M19 41c0-5-1-9 0-13 3-1 6 0 9 0v13"/>
        <g data-write transform="rotate(-8 90 60)">
          <text x="56" y="32">Locally</text>
          <text x="40" y="60">owned in</text>
          <text x="30" y="88">South Florida</text>
        </g>
      </svg>
      <svg class="hx-note hx-note-b" data-note viewBox="0 0 156 102" aria-hidden="true">
        <path data-draw d="M92 18c18-2 36-2 54-1 2 12 1 26 1 38-18 2-38 1-55 1-1-13-1-26 0-38z"/><path data-draw d="M100 27c13-1 26 0 39-1"/><path data-draw d="M100 37c13 1 26-1 39 0"/><path data-draw d="M100 47c13-1 26 0 38-1"/>
        <path data-draw d="M104 64c-4 6 4 9 0 16"/><path data-draw d="M120 64c-4 7 4 11 0 19"/><path data-draw d="M136 64c-4 6 4 9 0 16"/>
        <g data-write transform="rotate(-7 40 66)"><text x="0" y="62">Fresh</text><text x="14" y="88">airflow</text></g>
      </svg>
      <svg class="hx-note hx-note-c" data-note viewBox="0 0 228 108" aria-hidden="true">
        <path data-draw d="M165 15c-6 0-11 0-16 1-1 20-1 41 0 62 17 1 35 1 52 0 1-21 1-42 0-62-5-1-10-1-16-1"/><path data-draw d="M165 10c3 0 5 0 6-1 1-6 7-6 8 0 1 1 3 1 6 1 1 4 1 7 0 11-7 1-13 1-20 0-1-4-1-7 0-11z"/>
        <path data-draw d="M157 36l3 3 6-7"/><path data-draw d="M172 36c7-1 14 0 21-1"/><path data-draw d="M157 50l3 3 6-7"/><path data-draw d="M172 50c7 1 14 0 21 0"/><path data-draw d="M157 64l3 3 6-7"/><path data-draw d="M172 64c6-1 11 0 16-1"/>
        <path data-draw d="M122 56l14-9M128 45l9 1-3 9"/>
        <g data-write transform="rotate(6 62 70)">
          <text x="18" y="52">Easy to</text>
          <text x="26" y="80">work with</text>
        </g>
      </svg>
      <div class="hx-frame" data-frame>
        <h1 class="hx-title" data-title><span class="hx-line-a" data-line-a>${lines[0]}</span> <span class="hx-line-b" data-line-b>${lines[1]}</span></h1>
        <div class="hx-clip"><div class="hx-media" data-media><img src="${base}images/hero-technician.jpg?v=${V}" alt="Technician in a D&amp;R shirt cleaning a ceiling air duct with a vacuum hose" width="1084" height="1451" fetchpriority="high"></div></div>
      </div>
    </div>
  </div>
  <div class="hx-info">
    <div class="hx-infowrap">
      <div class="hx-content" data-content>
        <div class="hx-cols">
          <div class="hx-left">
            <span class="hx-rule" data-rule></span>
            <h2 data-reveal="1">${heading}</h2>
            <p data-reveal="1.5">${body}</p>
            <div class="hx-actions" data-reveal="1.5"><a class="btn btn--primary" href="${estimateUrl(base)}">Free Estimate Form</a><a class="hx-more" href="${base}videos.html">Watch our videos</a></div>
          </div>
          <div class="hx-collage" data-collage aria-hidden="true">
            ${heroCollage.map((column) => `<div class="hx-col"><div class="hx-reel">${column.map(([name, height]) => `<img src="${base}images/collage/${name}.jpg" alt="" width="440" height="${height}" loading="lazy" decoding="async" draggable="false">`).join("")}</div></div>`).join("\n            ")}
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
<script src="${base}js/vendor/gsap.min.js" defer></script>
<script src="${base}js/vendor/ScrollTrigger.min.js" defer></script>
<script src="${base}js/hero.js?v=${V}" defer></script>`;

/* ---------- Free estimate page (free-estimate.html): full-screen form ----------
   The questions are in js/estimate.js, the look is in css/estimate.css. It has no menu or footer on purpose. */
const backArrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4M11 5l-7 7 7 7"/></svg>';
export const estimateHead = ({ base }) => `<link rel="stylesheet" href="${base}css/estimate.css?v=${V}">\n`;
export const estimatePage = ({ base }) => `
<main id="main" class="fn" data-fn data-phone="${business.phoneDisplay}" data-phone-href="${business.phoneHref}" data-business="${esc(business.name)}" data-cities="${esc(JSON.stringify(Object.fromEntries([...cities, ...extraCityPages].map((c) => [c.slug, c.name]))))}">
  <h1 class="fn-title">Free estimate form</h1>
  <div class="fn-top">
    <button type="button" class="fn-icon" data-back aria-label="Previous question" disabled>${backArrow}</button>
    <img src="${base}images/logo-header.png?v=${V}" alt="${esc(business.name)}" width="520" height="222">
    <a class="fn-icon" data-close href="${base}index.html" aria-label="Close the form"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></a>
  </div>
  <div class="fn-prog" aria-hidden="true"></div>
  <p class="fn-count" aria-live="polite"></p>
  <div class="fn-stage"><noscript><p class="fn-help">Call or text us for your free estimate: <a href="tel:${business.phoneHref}">${business.phoneDisplay}</a></p></noscript></div>
  <div class="fn-bar">
    <p class="fn-hint" role="alert"></p>
    <div class="fn-bar-in">
      <button type="button" class="btn btn--quiet" data-back hidden>${backArrow} Back</button>
      <button type="button" class="btn btn--primary" data-next>Continue</button>
    </div>
  </div>
</main>
<script src="${base}js/config.js?v=${V}"></script>
<script src="${base}js/main.js?v=${V}" defer></script>
<script src="${base}js/estimate.js?v=${V}" defer></script>
</body>
</html>`;

/* ---------- Hero (city pages) ---------- */
export const hero = ({ base, heading, body, city = null, bg = null }) => `
<section class="hero">
  ${bg ? `<img class="hero__bg hero__bg--city" src="${base}${bg}" alt="" width="1200" height="800">` : `<img class="hero__bg" src="${base}images/tech-hose.jpg" alt="" width="896" height="1010">`}
  <div class="wrap hero__grid">
    <div class="hero__copy">
      ${city ? `<p class="hero__crumb"><a href="${base}index.html">Home</a> / ${esc(city.name)}</p>` : ""}
      <p class="hero__tag">${esc(business.tagline)}</p>
      <h1>${heading}</h1>
      <p class="hero__body">${body}</p>
      <div class="hero__cta">
        <div class="hero__cta-buttons">
          <a class="btn btn--primary hero__cta-main" href="${estimateUrl(base)}">Get my free estimate</a>
          <a class="btn hero__cta-call" href="tel:${business.phoneHref}">${icon.phone} Call or text ${esc(business.phoneDisplay)}</a>
        </div>
        <p class="hero__cta-note">Takes under 1 minute <span aria-hidden="true">·</span> Price given in person before any work <span aria-hidden="true">·</span> Before &amp; after photos with every job <span aria-hidden="true">·</span> No obligation</p>
      </div>
    </div>
    ${quoteForm({ base, city })}
  </div>
</section>
`;

/* ---------- Videos page ---------- */
const clips = [
  { file: "daniel-intro", title: "How long does it take to get a free estimate?", len: "0:46" },
  { file: "video-easier-than-ever", title: "We've made getting a free estimate easier than ever", len: "0:20" },
  { file: "video-do-your-ducts-look-like-this", title: "Do your air ducts look like this?", len: "0:18" },
  { file: "video-free-estimate-today", title: "Get your free estimate today", len: "0:08" },
];
export const videosPageBody = ({ base }) => `
${pageHero({ base, eyebrow: "Videos", title: "Watch our videos", lede: "Short videos from Daniel about air duct cleaning and how to get your free estimate.", crumb: "Videos" })}
<section class="section section--gray" aria-label="Videos">
  <div class="wrap">
    <ul class="clips">
      ${clips.map((c) => `<li class="clip">
        <video src="${base}images/${c.file}.mp4" poster="${base}images/${c.file}${c.file === "daniel-intro" ? "-poster" : ""}.jpg" controls playsinline preload="none" width="360" height="640" aria-label="Video: ${esc(c.title)}"></video>
        <div class="clip__body"><h2>${esc(c.title)}</h2><p>${c.len}</p></div>
      </li>`).join("")}
    </ul>
    <div class="clips__cta">
      <p>Ready? It takes under a minute.</p>
      <a class="btn btn--primary btn--lg" href="${estimateUrl(base)}">Get my free estimate</a>
    </div>
  </div>
</section>`;

/* ---------- Careers ---------- */
export const hiringBand = ({ base }) => `
<section class="hiring" aria-labelledby="hiring-title">
  <div class="wrap hiring__box">
    <img class="hiring__duck" src="${base}images/duck-badge.png" alt="" width="160" height="160" loading="lazy">
    <div class="hiring__text">
      <p class="hiring__badge"><span class="hiring__dot" aria-hidden="true"></span>Now hiring</p>
      <h2 id="hiring-title">Want to work with us?</h2>
      <p>We're looking for <strong>technicians, helpers and subcontractors</strong> across South Florida. No experience needed for helper roles. We'll train you.</p>
      <ul class="hiring__tags">
        <li>Full-time</li><li>Part-time</li><li>Per job</li><li>Training provided</li>
      </ul>
    </div>
    <div class="hiring__cta">
      <a class="btn btn--lg" href="${base}careers.html#apply">Apply now</a>
      <a class="hiring__link" href="${base}careers.html">See open roles</a>
    </div>
  </div>
</section>`;

const pick = (name, value, type = "checkbox") =>
  `<label class="chip"><input type="${type}" name="${name}" value="${esc(value)}"><span>${esc(value)}</span></label>`;

export const careersPage = ({ base }) => `
${pageHero({ base, eyebrow: "Careers", crumb: "Careers", title: "Join our team", lede: esc(careers.intro), actions: `<a class="btn btn--primary btn--lg" href="#apply">Apply now</a>` })}
<section class="section" aria-labelledby="roles-title">
  <div class="wrap">
    <div class="section__head"><p class="eyebrow">Open roles</p>
      <h2 id="roles-title">Who we're looking for</h2></div>
    <ul class="roles">
      ${careers.roles.map((r) => `<li class="role"><p class="role__type">${esc(r.type)}</p><h3>${esc(r.title)}</h3><p>${esc(r.body)}</p></li>`).join("")}
    </ul>
    <h3 class="roles__sub">What matters to us</h3>
    <ul class="about__points roles__points">${careers.lookingFor.map((p) => `<li>${icon.check}${esc(p)}</li>`).join("")}</ul>
  </div>
</section>
<section class="section section--gray" id="apply-section" aria-labelledby="apply-title">
  <div class="wrap apply-wrap">
    <form class="quote apply" id="apply" novalidate aria-labelledby="apply-title">
      <h2 class="quote__title" id="apply-title">Apply to work with D&amp;R</h2>
      <p class="apply__note">Takes about 2 minutes. We'll call or text you if it looks like a fit.</p>
      <div class="apply__fields">
        <div class="field-row">
          <div class="field">
            <label class="field__label" for="a-name">Full name <span class="req" aria-hidden="true">*</span></label>
            <input id="a-name" name="name" autocomplete="name" required aria-describedby="err-a-name">
            <p class="field__error" id="err-a-name"></p>
          </div>
          <div class="field">
            <label class="field__label" for="a-phone">Phone <span class="req" aria-hidden="true">*</span></label>
            <input id="a-phone" name="phone" type="tel" autocomplete="tel" required aria-describedby="err-a-phone">
            <p class="field__error" id="err-a-phone"></p>
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label class="field__label" for="a-email">Email</label>
            <input id="a-email" name="email" type="email" autocomplete="email" aria-describedby="err-a-email">
            <p class="field__error" id="err-a-email"></p>
          </div>
          <div class="field">
            <label class="field__label" for="a-city">City you live in <span class="req" aria-hidden="true">*</span></label>
            <input id="a-city" name="city" autocomplete="address-level2" required aria-describedby="err-a-city">
            <p class="field__error" id="err-a-city"></p>
          </div>
        </div>
        <div class="field">
          <span class="field__label" id="lbl-role">I'm applying as <span class="req" aria-hidden="true">*</span></span>
          <div class="chips" role="radiogroup" aria-labelledby="lbl-role" aria-describedby="err-a-role" data-group="role">
            ${pick("role", "Technician / helper", "radio")}
            ${pick("role", "Experienced HVAC / duct tech", "radio")}
            ${pick("role", "Subcontractor (own business)", "radio")}
          </div>
          <p class="field__error" id="err-a-role"></p>
        </div>
        <div class="field-row">
          <div class="field">
            <label class="field__label" for="a-exp">Experience in duct cleaning or HVAC <span class="req" aria-hidden="true">*</span></label>
            <select id="a-exp" name="experience" required aria-describedby="err-a-exp">
              <option value="">Please select</option>
              <option>None, ready to learn</option><option>Less than 1 year</option><option>1–3 years</option><option>3+ years</option>
            </select>
            <p class="field__error" id="err-a-exp"></p>
          </div>
          <div class="field">
            <label class="field__label" for="a-license">Do you have an HVAC license?</label>
            <select id="a-license" name="license">
              <option value="">Please select</option>
              <option>Yes</option><option>No</option><option>Working on it</option>
            </select>
          </div>
        </div>
        <div class="field">
          <span class="field__label" id="lbl-avail">When can you work?</span>
          <div class="chips" role="group" aria-labelledby="lbl-avail">
            ${["Full-time", "Part-time", "Per job"].map((v) => pick("availability", v)).join("")}
          </div>
        </div>
        <div class="field">
          <span class="field__label" id="lbl-have">I have</span>
          <div class="chips" role="group" aria-labelledby="lbl-have">
            ${["A valid driver's license", "Reliable transportation", "My own tools / equipment", "Insurance (subcontractors)"].map((v) => pick("has", v)).join("")}
          </div>
        </div>
        <div class="field">
          <label class="field__label" for="a-about">Tell us a little about yourself</label>
          <textarea id="a-about" name="about" rows="3" placeholder="Past jobs, what you're good at, when you could start…"></textarea>
        </div>
        <div class="field">
          <label class="consent"><input type="checkbox" name="consent" value="yes" required aria-describedby="err-a-consent">
            <span>I agree that ${esc(business.name)} may contact me by call or text about this application.</span></label>
          <p class="field__error" id="err-a-consent"></p>
        </div>
      </div>
      <div class="quote__done" hidden tabindex="-1">
        <span class="quote__done-icon">${icon.check}</span>
        <h3>Application sent</h3>
        <p>Thanks for applying! We'll be in touch if it looks like a good fit.</p>
      </div>
      <p class="quote__fail" role="alert" hidden></p>
      <div class="quote__nav"><button type="submit" class="btn btn--primary btn--wide" data-submit>Send my application</button></div>
      <p class="quote__call">Questions? Email <a href="mailto:${business.email}">${business.email}</a></p>
    </form>
  </div>
</section>`;

export { esc, icon };

/* ---------- Services page (services.html): written for beginners ---------- */
/* The three guide sections (what you notice, how air moves, every service explained).
   Used on services.html and on the home page in place of the short services list. */
/* Stylesheet for the cards and the four boxes (css/services.css, js/services.js) */
export const servicesHead = ({ base }) => `<link rel="stylesheet" href="${base}css/services.css?v=${V}">`;
// Where the homepage boxes lead. The homepage shows only the cards and the four boxes.
const ownPages = { cards: "services.html", path: "how-your-ac-works.html", list: "services.html#every-service" };
const servicesParts = ({ base, firstId = "services", eyebrows = ["Step 1", "Step 2", "Step 3"], boxes = true, pages = false, H = "h2" }) => {
  const to = Object.fromEntries(Object.entries(ownPages).map(([k, v]) => [k, base + v]));
  const svcHref = (title) => `${pages ? to.cards : ""}#${svcId(title)}`;
  const g = servicesGuide;
  const [estimate, ...rest] = services;
  const go = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
  const photos = rest.map((sv) => g.details[sv.title]?.photo).filter((f) => f && !f.includes("tech-") && !f.includes("mold")).slice(0, 4); // tech- photos show an old phone number
  const card = (sv) => {
    const d = g.details[sv.title] || {};
    return `<article class="svc-detail" id="${d.id}">
      <div class="svc-detail__media">${
        d.photo
          ? `<img src="${base}${d.photo}" alt="${esc(d.photoAlt || sv.title)}" loading="lazy">${d.photoCredit ? `<span class="svc-detail__credit">${esc(d.photoCredit)}</span>` : ""}`
          : `<span class="svc-detail__icon">${icon[sv.icon]}</span>`
      }</div>
      <div class="svc-detail__body">
        <h3>${esc(sv.title)}</h3>
        ${sv.benefit ? `<p class="svc-benefit"><strong>What you get:</strong> ${esc(sv.benefit)}</p>` : ""}
        <p class="svc-detail__plain"><strong>In plain words:</strong> ${esc(d.plain)}</p>
        <p class="svc-detail__label">You might need it if:</p>
        <ul class="svc-detail__signs">${(d.signs || []).map((x) => `<li>${icon.check}${esc(x)}</li>`).join("")}</ul>
        <p class="svc-detail__label">What we do:</p>
        <p>${esc(sv.body)}</p>
      </div>
    </article>`;
  };
  const cards = `
<section class="sc" id="${firstId}" data-sc aria-labelledby="symptoms-title">
  <div class="sc__pin"><div class="sc__sticky"><div class="sc__scene">
    <div class="sc__view">
      <div class="sc__head">
        <div class="sc__title">
          <p class="eyebrow">${eyebrows[0]}</p>
          <h2 class="sc__h" id="symptoms-title">What are you noticing at home?</h2>
          <p class="sc__hint">Pick the one that sounds like your home to see what usually fixes it.</p>
        </div>
        <div class="sc__nav"><button type="button" data-sc-step="-1" aria-label="Previous card">${go}</button><button type="button" data-sc-step="1" aria-label="Next card">${go}</button></div>
      </div>
      <div class="sc__stage"><ul class="sc__cards">
        ${g.symptoms
          .map(
            (x) => `<li class="sc-card">
          <div class="sc-face sc-front"><img src="${base}${x.photo}" alt="" draggable="false" loading="lazy"><div class="sc-text"><h3>${esc(x.sign)}</h3><p>${esc(x.why)}</p><button class="sc-turn" type="button"><i>${go}</i>See what fixes it</button></div></div>
          <div class="sc-face sc-back"><p class="sc-card__again" aria-hidden="true">${esc(x.sign)}</p><p class="sc-card__fix">Usually fixed by:</p><div class="sc-card__links">${x.fix.map((f) => `<a href="${f === "Free estimate" ? estimateUrl(base) : svcHref(f)}" draggable="false">${esc(f)}</a>`).join("")}</div><button class="sc-turn" type="button"><i>${go}</i>Turn back</button></div>
        </li>`
          )
          .join("")}
      </ul></div>
    </div>
    ${boxes ? `<a class="sc__tag" href="${to.cards}"><span class="sc-go">${go}</span>What are you noticing at home?</a>` : ""}
  </div></div></div>
  ${boxes ? `<nav class="sc__grid" aria-label="Services sections">
    <div class="sc__slot"></div>
    <a class="sc-box sc-box--path" href="${to.path}"><ol class="sc-path">${g.path.map((x) => `<li>${esc(x.name)}</li>`).join("")}</ol><span class="sc-box__label"><span class="sc-go">${go}</span>How air moves through your home</span></a>
    <a class="sc-box sc-box--list" href="${to.list}">${photos.map((f) => `<img src="${base}${f}" alt="" loading="lazy">`).join("")}<span class="sc-box__label"><span class="sc-go">${go}</span>Every service, explained simply</span></a>
    <a class="sc-box sc-box--free" href="${estimateUrl(base)}"><img src="${base}images/logo-full.webp" alt="D&amp;R Air Duct Cleaning, ${business.phoneDisplay}" width="900" height="597" loading="lazy"><span class="sc-box__label"><span class="sc-go">${go}</span>Get a free estimate</span></a>
  </nav>` : ""}
</section>`;
  const path = `<section class="sc sc--path" id="how-air-moves" data-sc aria-labelledby="path-title">
  <div class="sc__scene">
    <div class="sc__view">
      <div class="sc__head">
        <div class="sc__title">
          <p class="eyebrow">${eyebrows[1]}</p>
          <${H} class="sc__h" id="path-title">How air moves through your home</${H}>
          <p class="sc__hint">Your AC pulls air in, cools it and sends it back out to every room. Then it starts again. Here are the five stops, in order.</p>
        </div>
        <div class="sc__nav"><button type="button" data-sc-step="-1" aria-label="Previous step">${go}</button><button type="button" data-sc-step="1" aria-label="Next step">${go}</button></div>
      </div>
      <div class="sc__stage"><ol class="sc__cards">
        ${g.path
          .map(
            (x, i) => `<li class="sc-card">
          <div class="sc-face sc-front"><img src="${base}${x.photo}" alt="" draggable="false" loading="lazy"><div class="sc-text"><span class="sc-num"><b>${i + 1}</b> of ${g.path.length}</span><h3>${esc(x.name)}</h3><p>${esc(x.text)}</p></div></div>
        </li>`
          )
          .join("")}
      </ol></div>
    </div>
  </div>
  <p class="sc__note"><strong>Why this matters:</strong> dirt anywhere along this path gets carried into every room. That's why we clean the whole path, not just the vents you can see.</p>
</section>`;
  const list = `
<section class="section svc-dark" id="every-service" aria-labelledby="svc-title">
  <div class="wrap">
    <div class="section__head">
      <p class="eyebrow">${eyebrows[2]}</p>
      <h2 class="sc__h" id="svc-title">Every service, explained simply</h2>
      <p class="lede">Prices depend on your home and your system, so the technician gives you the price in person before any work starts. ${esc(g.hepa)}</p>
    </div>
    <div class="estimate-note" id="${svcId(estimate.title)}">
      <h3>${esc(estimate.title)}</h3>
      ${estimate.benefit ? `<p class="svc-benefit"><strong>What you get:</strong> ${esc(estimate.benefit)}</p>` : ""}
      <p>${esc(estimate.body)}</p>
      <a class="btn btn--primary" href="${estimateUrl(base)}">Get a free estimate</a>
    </div>
    <div class="svc-details">${rest.map(card).join("")}</div>
  </div>
</section>`;
  const script = `<script src="${base}js/services.js?v=${V}" defer></script>`;
  return { cards, path, list, script };
};
/* Services page: all three sections, one after another, without the four boxes */
export const servicesGuideSections = (o) => { const x = servicesParts({ ...o, boxes: false }); return x.cards + x.path + x.list + x.script; };
/* Homepage: the cards and the four boxes, which lead to the pages below */
export const servicesHome = ({ base }) => { const x = servicesParts({ base, eyebrows: ["Services", "", ""], pages: true }); return x.cards + x.script; };
/* "How your AC works" on a page of its own */
export const servicesPath = ({ base }) => { const x = servicesParts({ base, eyebrows: ["", "How your AC works", ""], H: "h1" }); return x.path + x.script; };

const svcId = (title) => servicesGuide.details[title]?.id || "";
export const servicesPage = ({ base }) => {
  const g = servicesGuide;
  const [estimate, ...rest] = services;
  return `
${pageHero({
  base,
  eyebrow: "Services",
  crumb: "Services",
  title: esc(g.hero.title),
  lede: esc(g.hero.lede),
  actions: `<div class="page-hero__actions"><a class="btn btn--primary" href="#symptoms">What are you noticing?</a><a class="btn" href="${estimateUrl(base)}">Get a free estimate</a></div>`,
})}
${servicesGuideSections({ base, firstId: "symptoms" })}
<section class="section section--gray" aria-labelledby="est-title">
  <div class="wrap">
    <div class="section__head">
      <p class="eyebrow">No pressure</p>
      <h2 id="est-title">${esc(estimateInfo.title)}</h2>
    </div>
    <ol class="est-steps">${estimateInfo.cards.map((st) => `<li><h3>${esc(st.title)}</h3><p>${esc(st.text)}</p></li>`).join("")}</ol>
  </div>
</section>
${faqSection()}
<section class="section section--dark work-quote" aria-labelledby="quote-title">
  <div class="wrap work-quote__grid">
    <div>
      <h2>Still not sure? That's what the free estimate is for.</h2>
      <p class="lede">Pick "Not sure" in the form. A technician looks at your system, explains what they find and gives you the price in person.</p>
    </div>
    ${quoteForm({ base })}
  </div>
</section>`;
};
