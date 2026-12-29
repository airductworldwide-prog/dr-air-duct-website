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
    <img class="brand__logo" src="${base}images/logo.png" alt="${esc(business.name)} home" width="560" height="246">
  </a>`;

/* ---------- Google Analytics 4 (added once per page, only when a Measurement ID is set) ---------- */
const gaTag = () => {
  const id = (analytics.measurementId || "").trim();
  if (!/^G-[A-Z0-9]+$/.test(id)) return "";
  const aw = /^AW-\d+$/.test(analytics.googleAdsId || "") ? analytics.googleAdsId : "";
  // Google Ads itself is loaded by the Google tag (added there as a destination, in Tag Manager GTM-N5QK2WGJ),
  // so there is no gtag("config","AW-...") here: adding it back would count every page visit twice.
  const ads = aw
    ? `window.DR_ADS={lead:"${analytics.adsLeadLabel ? `${aw}/${analytics.adsLeadLabel}` : ""}",call:"${analytics.adsCallLabel ? `${aw}/${analytics.adsCallLabel}` : ""}"};`
    : "";
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}if(!window.__drGa){window.__drGa=1;gtag("js",new Date());gtag("config","${id}");${ads}}</script>
`;
};

/* ---------- Head / header / footer ---------- */
export const head = ({ title, description, base, canonicalPath }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#B3122B">
${gaTag()}<link rel="icon" type="image/png" href="${base}images/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${base}css/styles.css?v=${V}">
<script>document.documentElement.classList.add("js");setTimeout(function(){if(!window.__drMotion)document.documentElement.classList.add("motion-off")},3000);</script>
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
  sameAs: ["https://www.facebook.com/airductsouthflorida", "https://www.instagram.com/airductsouthflorida"],
})}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>`;

export const header = ({ base, current = "" }) => `
<div class="topbar">
  <div class="wrap topbar__row">
    <p>Locally owned in South Florida <span aria-hidden="true">·</span> Free estimates <span aria-hidden="true">·</span> ${esc(business.hours)}</p>
    <a href="tel:${business.phoneHref}">${icon.phone}Call or text ${business.phoneDisplay}</a>
  </div>
</div>
<header class="site-header${current === "" ? " site-header--home" : ""}">
  <div class="wrap site-header__row">
    <div class="brand-wrap">
      ${wordmark(base)}
      <p class="brand-powered">Powered by <a href="https://airductsouthflorida.com/">Air Duct South Florida</a></p>
    </div>
    <nav class="nav" id="site-nav" aria-label="Main">
      <ul class="nav__list">
        <li><a href="${base}services.html"${current === "services" ? ' aria-current="page"' : ""}>Services</a></li>
        <li><a href="${base}our-work.html"${current === "our-work" ? ' aria-current="page"' : ""}>Our Work</a></li>
        <li><a href="${base}about.html"${current === "about" ? ' aria-current="page"' : ""}>About Us</a></li>
        <li><a href="${base}index.html#reviews">Reviews</a></li>
        <li class="nav__drop">
          <button class="nav__drop-btn" aria-expanded="false" aria-controls="loc-menu">Locations ${icon.chevron}</button>
          <ul class="nav__menu nav__menu--cities" id="loc-menu">
            ${[...cities, ...extraCityPages]
              .sort((a, b) => a.name.localeCompare(b.name))
              .map(
                (c) =>
                  `<li><a href="${base}locations/${c.slug}.html"${current === c.slug ? ' aria-current="page"' : ""}>${esc(c.name)}</a></li>`
              )
              .join("")}
            <li class="nav__menu-all"><a href="${base}index.html#service-area">All service areas</a></li>
          </ul>
        </li>
        <li><a href="${base}index.html#faq">FAQ</a></li>
        <li><a href="https://blog.dandrairductandhvac.com/"${current === "blog" ? ' aria-current="page"' : ""}>Blog</a></li>
        <li><a href="${base}careers.html"${current === "careers" ? ' aria-current="page"' : ""}>Careers <span class="nav__badge">Hiring</span></a></li>
      </ul>
    </nav>
    <div class="site-header__actions">
      <a class="header-phone" href="tel:${business.phoneHref}">${icon.phone}<span>${business.phoneDisplay}</span></a>
      <a class="btn btn--primary btn--sm header-cta" href="${["careers", "about", "videos", "blog"].includes(current) ? `${base}index.html` : ""}#quote">Get a Free Estimate</a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">${icon.menu}</button>
    </div>
  </div>
</header>`;

export const footer = ({ base, quoteHref = "#quote" }) => `
<section class="closing" aria-labelledby="closing-title">
  <div class="wrap closing__row">
    <div>
      <h2 id="closing-title">Ready for cleaner air?</h2>
      <p>Book a free estimate. A technician looks at your system and gives you the price in person.</p>
    </div>
    <div class="closing__actions">
      <a class="btn btn--primary btn--lg" href="${quoteHref}">Get a free estimate</a>
      <a class="closing__phone" href="tel:${business.phoneHref}">${icon.phone}<span><small>Or call us</small>${business.phoneDisplay}</span></a>
    </div>
  </div>
</section>
<footer class="site-footer">
  <div class="wrap site-footer__grid">
    <div>
      ${wordmark(base)}
      <p class="site-footer__tag">${esc(business.tagline)}</p>
    </div>
    <div>
      <h3>Contact</h3>
      <ul>
        <li><a href="tel:${business.phoneHref}">${business.phoneDisplay}</a></li>
        <li><a href="mailto:${business.email}">${business.email}</a></li>
        <li>${esc(business.hours)}</li>
        <li><a href="${base}careers.html">Careers: join our team</a></li>
        <li><a href="${base}videos.html">Watch our videos</a></li>
        <li><a href="https://blog.dandrairductandhvac.com/">Read our blog</a></li>
        <li><a href="https://www.facebook.com/airductsouthflorida" rel="noopener">Facebook</a> <span aria-hidden="true">·</span> <a href="https://www.instagram.com/airductsouthflorida" rel="noopener">Instagram</a></li>
        ${business.reviewLink ? `<li><a href="${business.reviewLink}" rel="noopener">Leave us a Google review</a></li>` : ""}
      </ul>
    </div>
    <div>
      <h3>Locations</h3>
      <ul>${cities.map((c) => `<li><a href="${base}locations/${c.slug}.html">${esc(c.name)}</a></li>`).join("")}</ul>
    </div>
    <div>
      <h3>Services</h3>
      <ul>${services.map((s) => `<li><a href="${base}services.html#${servicesGuide.details[s.title]?.id || ""}">${esc(s.title)}</a></li>`).join("")}</ul>
    </div>
  </div>
  <div class="wrap site-footer__legal">
    <p>&copy; <span data-year>2026</span> ${esc(business.name)}. Serving ${esc(business.counties)}.${business.license ? ` License #${esc(business.license)}.` : ""}</p>
  </div>
</footer>
<div class="mobile-cta"><a class="mobile-call" href="tel:${business.phoneHref}">${icon.phone} Call now</a><a class="mobile-text" href="sms:${business.phoneHref}">Text us</a></div>
<script src="${base}js/config.js?v=${V}"></script>
<script src="${base}js/main.js?v=${V}" defer></script>
<script src="${base}js/chat.js?v=${V}" data-phone="${esc(business.phoneDisplay)}" data-tel="${business.phoneHref}" defer></script>
</body>
</html>`;

/* ---------- Quote form: same questions everywhere, tagged by city ---------- */
const chip = (name, value, label, type = "checkbox") =>
  `<label class="chip"><input type="${type}" name="${name}" value="${esc(value)}"><span>${esc(label)}</span></label>`;

export const quoteForm = ({ base, city = null }) => `
<form class="quote" id="quote" novalidate data-city="${city ? esc(city.name) : ""}" aria-labelledby="quote-title">
  ${business.googleRating ? `<a class="quote__rating" href="${business.googleProfile}" target="_blank" rel="noopener"><span class="quote__stars" aria-hidden="true">★★★★★</span> ${esc(business.googleRating)} on Google <span aria-hidden="true">·</span> <u>Read our reviews</u></a>` : ""}
  <h2 class="quote__title" id="quote-title">Get Your Free Estimate${city ? ` in ${esc(city.name)}` : ""}</h2>
  <div class="watch" data-timer>
    <svg class="watch__icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M10 2.5h4M18.5 6l1.5-1.5"/></svg>
    <span class="watch__digits" aria-hidden="true" data-timer-num>01:00</span>
    <span class="watch__text">Fill out this form in under 1 minute to get your free estimate</span>
    <span class="watch__bar" aria-hidden="true"><span></span></span>
  </div>
  <div class="quote__track" aria-hidden="true">
    <div class="quote__fill"></div>
  </div>
  <p class="quote__stepcount" aria-live="polite">Step <span data-step-num>1</span> of 3</p>

  <fieldset class="quote__step" data-step="1">
    <legend>What do you need cleaned?</legend>
    <div class="field" data-group="services">
      <span class="field__label" id="lbl-services">Services <span class="req" aria-hidden="true">*</span></span>
      <div class="chips" role="group" aria-labelledby="lbl-services" aria-describedby="err-services">
        ${chip("services", "Air ducts", "Air ducts")}
        ${chip("services", "Vent deep cleaning", "Vent deep cleaning")}
        ${chip("services", "Dryer vent", "Dryer vent")}
        ${chip("services", "HVAC system", "HVAC system")}
        ${chip("services", "Coil", "Coil")}
        ${chip("services", "Blower", "Blower")}
        ${chip("services", "Sanitizing / mold", "Sanitizing / mold")}
        ${chip("services", "Not sure", "Not sure yet")}
      </div>
      <p class="field__error" id="err-services"></p>
    </div>
    <div class="field-row">
      <div class="field">
        <label class="field__label" for="property">Property type <span class="req" aria-hidden="true">*</span></label>
        <select id="property" name="property" required aria-describedby="err-property">
          <option value="">Please select</option>
          <option>House</option><option>Townhouse</option><option>Condo / apartment</option><option>Business</option>
        </select>
        <p class="field__error" id="err-property"></p>
      </div>
      <div class="field">
        <label class="field__label" for="systems">AC systems <span class="req" aria-hidden="true">*</span></label>
        <select id="systems" name="systems" required aria-describedby="err-systems">
          <option value="">Please select</option>
          <option>1</option><option>2</option><option>3 or more</option><option>Not sure</option>
        </select>
        <p class="field__error" id="err-systems"></p>
      </div>
    </div>
    <div class="field">
      <label class="field__label" for="vents">About how many vents?</label>
      <select id="vents" name="vents">
        <option value="">Not sure</option>
        <option>Under 10</option><option>10–15</option><option>16–25</option><option>More than 25</option>
      </select>
    </div>
  </fieldset>

  <fieldset class="quote__step" data-step="2" hidden>
    <legend>Where and when?</legend>
    <div class="field-row">
      <div class="field">
        <label class="field__label" for="zip">ZIP code <span class="req" aria-hidden="true">*</span></label>
        <input id="zip" name="zip" inputmode="numeric" autocomplete="postal-code" maxlength="5" required pattern="[0-9]{5}" aria-describedby="err-zip">
        <p class="field__error" id="err-zip"></p>
      </div>
      ${
        city
          ? `<input type="hidden" name="city" value="${esc(city.name)}">
      <div class="field"><span class="field__label">City</span><p class="field__static">${icon.pin}${esc(city.name)}</p></div>`
          : `<div class="field">
        <label class="field__label" for="city">City <span class="req" aria-hidden="true">*</span></label>
        <select id="city" name="city" required aria-describedby="err-city">
          <option value="">Please select</option>
          ${cities.map((c) => `<option>${esc(c.name)}</option>`).join("")}
          <option>Other South Florida city</option>
        </select>
        <p class="field__error" id="err-city"></p>
      </div>`
      }
    </div>
    <div class="field">
      <span class="field__label" id="lbl-timing">When would you like it done? <span class="req" aria-hidden="true">*</span></span>
      <div class="chips" role="radiogroup" aria-labelledby="lbl-timing" aria-describedby="err-timing" data-group="timing">
        ${chip("timing", "As soon as possible", "As soon as possible", "radio")}
        ${chip("timing", "This week", "This week", "radio")}
        ${chip("timing", "In the next 2 weeks", "Next 2 weeks", "radio")}
        ${chip("timing", "Just want an estimate", "Just want an estimate", "radio")}
      </div>
      <p class="field__error" id="err-timing"></p>
    </div>
  </fieldset>

  <fieldset class="quote__step" data-step="3" hidden>
    <legend>How do we reach you?</legend>
    <div class="field">
      <label class="field__label" for="name">Full name <span class="req" aria-hidden="true">*</span></label>
      <input id="name" name="name" autocomplete="name" required aria-describedby="err-name">
      <p class="field__error" id="err-name"></p>
    </div>
    <div class="field-row">
      <div class="field">
        <label class="field__label" for="phone">Phone <span class="req" aria-hidden="true">*</span></label>
        <input id="phone" name="phone" type="tel" autocomplete="tel" required aria-describedby="err-phone">
        <p class="field__error" id="err-phone"></p>
      </div>
      <div class="field">
        <label class="field__label" for="email">Email <span class="req" aria-hidden="true">*</span></label>
        <input id="email" name="email" type="email" autocomplete="email" required aria-describedby="err-email">
        <p class="field__error" id="err-email"></p>
      </div>
    </div>
    <div class="field">
      <label class="field__label" for="notes">Anything we should know?</label>
      <textarea id="notes" name="notes" rows="2" placeholder="Pets, allergies, gate code, best time to call…"></textarea>
    </div>
    <div class="field">
      <label class="consent"><input type="checkbox" name="consent" value="yes" required aria-describedby="err-consent">
        <span>I agree that ${esc(business.name)} may contact me by call or text about my estimate. Message and data rates may apply. Reply STOP to opt out.</span></label>
      <p class="field__error" id="err-consent"></p>
    </div>
  </fieldset>

  <div class="quote__done" hidden tabindex="-1">
    <span class="quote__done-icon">${icon.check}</span>
    <h3>Request sent</h3>
    <p>Thanks! We'll reach out shortly to schedule your free estimate. Need it faster? Call <a href="tel:${business.phoneHref}">${business.phoneDisplay}</a>.</p>
  </div>
  <p class="quote__fail" role="alert" hidden></p>

  <div class="quote__nav">
    <button type="button" class="btn btn--text" data-back hidden>${icon.arrowLeft} Back</button>
    <button type="button" class="btn btn--primary btn--wide" data-next>Next</button>
    <button type="submit" class="btn btn--primary btn--wide" data-submit hidden>Request my free estimate</button>
  </div>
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
      <a class="btn btn--primary" href="#quote">Get a free estimate</a>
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

export const aboutSection = ({ base }) => `
<section class="section" id="about" aria-labelledby="about-title">
  <div class="wrap about">
    <div class="about__copy">
      <p class="eyebrow">Who we are</p>
      <h2 id="about-title">${esc(about.title)}</h2>
      ${about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      <ul class="about__points">${about.points.map((p) => `<li>${icon.check}${esc(p)}</li>`).join("")}</ul>
    </div>
    <div class="about__grid">
      ${about.photos.map((p) => `<img src="${base}${p.src}" alt="${esc(p.alt)}" loading="lazy">`).join("")}
    </div>
  </div>
</section>`;

const portrait = (base, p, cls = "") => `<div class="portrait ${cls}">
  ${
    p.photo
      ? `<img src="${base}${p.photo}" alt="${esc(p.name)}, ${esc(p.role)} at D&amp;R Air Duct Cleaning" loading="lazy"${p.photoFocus ? ` style="object-position: ${esc(p.photoFocus)}"` : ""}>`
      : `<span class="portrait__mono" aria-hidden="true">${esc(p.name.charAt(0))}</span>`
  }
</div>`;

// Home page: short preview that links to the About page
export const teamSection = ({ base }) => `
<section class="section section--gray" id="team" aria-labelledby="team-title">
  <div class="wrap team-preview">
    <div class="team-preview__copy">
      <p class="eyebrow">The team</p>
      <h2 id="team-title">${esc(team.title)}</h2>
      <p class="lede">${esc(team.intro)}</p>
      <a class="btn btn--primary" href="${base}about.html">Meet the team</a>
    </div>
    <ul class="owner-cards${team.people.length === 1 ? " owner-cards--solo" : ""}">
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
  </div>
</section>`;

export const aboutPageBody = ({ base }) => `
${pageHero({ base, eyebrow: "About us", crumb: "About Us", title: esc(aboutPage.heading), lede: esc(aboutPage.lede) })}
<section class="glance" aria-label="D&amp;R at a glance">
  <dl class="wrap glance__row">
    <div><dt>Service area</dt><dd>${esc(business.counties)}</dd></div>
    <div><dt>Estimates</dt><dd>Free, given in person</dd></div>
    <div><dt>Hours</dt><dd>${esc(business.hours)}</dd></div>
    <div><dt>${business.license ? "License" : "Contact"}</dt><dd>${business.license ? `#${esc(business.license)}` : `<a href="tel:${business.phoneHref}">${business.phoneDisplay}</a>`}</dd></div>
  </dl>
</section>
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
    <div class="story__copy">
      <p class="eyebrow">Who we are</p>
      <h2 id="story-title">${esc(aboutPage.storyTitle)}</h2>
      ${aboutPage.story.map((s, i) => `<p${i === 0 ? ' class="story__lead"' : ""}>${esc(s)}</p>`).join("")}
    </div>
    <figure class="story__photo">
      <img src="${base}images/tech-hose.jpg" alt="D&amp;R technician cleaning a duct with a HEPA vacuum hose" loading="lazy">
    </figure>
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
      <a class="btn btn--primary" href="#quote">Book my free estimate</a>
    </div>
  </div>
</section>`;

const googleG = `<svg class="g-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2-1.9 3.2-4.7 3.2-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7.1H2.1a11 11 0 0 0 0 9.9z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>`;

const reviewCard = (r, i, featured = false) => {
  const needle = esc(r.headline).replace(/[.!]$/, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const text = esc(r.text).replace(new RegExp(needle, "i"), (m) => `<mark>${m}</mark>`);
  return `<li class="review${featured ? " review--featured" : ""}">
        <p class="review__headline">&ldquo;${esc(r.headline)}&rdquo;</p>
        <blockquote><p>${text}</p></blockquote>
        <div class="review__who">
          <span class="review__avatar review__avatar--${i % 4}" aria-hidden="true">${esc(r.name.charAt(0))}</span>
          <span><strong>${esc(r.name)}</strong><small>${esc(r.context)}</small></span>
          <span class="review__meta">${r.stars ? `<span class="review__stars" role="img" aria-label="${r.stars} out of 5 stars">${icon.star.repeat(r.stars)}</span>` : ""}<small>${googleG} Google</small></span>
        </div>
      </li>`;
};

export const reviewsSection = ({ base = "" } = {}) => `
<section class="section section--warm" id="reviews" aria-labelledby="reviews-title">
  <div class="wrap">
    <div class="section__head reviews__head">
      <div>
        <p class="eyebrow">Reviews</p>
        <h2 id="reviews-title">Don't take our word for it</h2>
        <p class="lede">These are our neighbors in South Florida, in their own words, straight from our Google page.</p>
      </div>
      <p class="reviews__source">${googleG}<span><strong>5.0 <span class="reviews__stars" aria-hidden="true">${icon.star.repeat(5)}</span></strong>5-star rated on Google</span></p>
    </div>
    <ul class="reviews">
      ${reviews.map((r, i) => reviewCard(r, i, i === 0)).join("")}
    </ul>
    <div class="reviews__thanks">
      <div class="reviews__faces" aria-hidden="true"><img src="${base}team/daniel.jpg" alt="" style="object-position: 62% 40%"></div>
      <p><strong>Thank you to everyone who took the time to write about us.</strong> Every review here is from a real customer who let us into their home. That means a lot to a small local company like ours. <span class="reviews__sign">&mdash; Daniel</span></p>
    </div>
    ${business.reviewLink ? `<div class="reviews__leave">
      <p>Had us out to your home? We'd love to hear how it went.</p>
      <a class="btn reviews__leave-btn" href="${business.reviewLink}" target="_blank" rel="noopener">${googleG}Leave us a review</a>
    </div>` : ""}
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
      <p class="lede">We clean homes and businesses across ${esc(business.counties)}. Pick your city for local details and a free estimate.</p>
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

/* ---------- Hero ---------- */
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
          <a class="btn btn--primary hero__cta-main" href="#quote">Get my free estimate</a>
          <a class="btn hero__cta-call" href="tel:${business.phoneHref}">${icon.phone} Call or text ${esc(business.phoneDisplay)}</a>
        </div>
        <p class="hero__cta-note">Takes under 1 minute <span aria-hidden="true">·</span> Price given in person before any work <span aria-hidden="true">·</span> Before &amp; after photos with every job <span aria-hidden="true">·</span> No obligation</p>
      </div>
    </div>
    ${quoteForm({ base, city })}
  </div>
</section>
<section class="trust" aria-label="Why homeowners pick D&amp;R">
  <ul class="wrap trust__row">
    <li>${icon.tag}<span><strong>Free estimates</strong>Know the price first</span></li>
    <li>${icon.check}<span><strong>Licensed HVAC pro</strong>On our team</span></li>
    <li>${icon.camera}<span><strong>Before &amp; after photos</strong>See what you paid for</span></li>
    <li>${icon.home}<span><strong>Owner-operated</strong>Talk to the owner</span></li>
  </ul>
</section>`;

/* ---------- Intro video (home): plays once by itself when scrolled into view, then stays paused ---------- */
export const introVideo = ({ base }) => `
<section class="section intro-video" aria-labelledby="intro-video-title">
  <div class="wrap intro-video__grid">
    <div class="intro-video__copy">
      <p class="eyebrow">Watch</p>
      <h2 id="intro-video-title">How Long Does It Take To Get A Free Estimate?</h2>
      <p class="lede">Looking for air duct cleaning or HVAC service in South Florida? Daniel shows you how to get your free estimate, right here on our site.</p>
      <div class="intro-video__actions"><a class="btn btn--primary" href="#quote">Get my free estimate</a><a class="intro-video__more" href="${base}videos.html">Watch more videos →</a></div>
    </div>
    <p class="intro-video__note" aria-hidden="true">
      <span>From Daniel</span>
      <svg class="intro-video__arrow" viewBox="0 0 120 70" fill="none"><path d="M6 14c30-12 70-10 98 30" /><path d="M88 42l17 4 2-18" /></svg>
      <svg class="intro-video__arrow intro-video__arrow--down" viewBox="0 0 60 80" fill="none"><path d="M14 4c22 14 26 40 18 66" /><path d="M20 58l12 14 12-14" /></svg>
    </p>
    <figure class="intro-video__frame">
      <video data-autoplay-once src="${base}images/daniel-intro.mp4" poster="${base}images/daniel-intro-poster.jpg" muted playsinline controls preload="metadata" width="360" height="640" aria-label="Video: a message from Daniel at D&amp;R Air Duct Cleaning"></video>
    </figure>
  </div>
</section>`;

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
      <a class="btn btn--primary btn--lg" href="${base}index.html#quote">Get my free estimate</a>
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
      <a class="btn btn--white btn--lg" href="${base}careers.html#apply">Apply now</a>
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
export const servicesGuideSections = ({ base, firstId = "services", eyebrows = ["Step 1", "Step 2", "Step 3"] }) => {
  const g = servicesGuide;
  const [estimate, ...rest] = services;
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
  return `
<section class="section" id="${firstId}" aria-labelledby="symptoms-title">
  <div class="wrap">
    <div class="section__head">
      <p class="eyebrow">${eyebrows[0]}</p>
      <h2 id="symptoms-title">What are you noticing at home?</h2>
      <p class="lede">Pick the one that sounds like your home. Tap a service to read what it is.</p>
    </div>
    <ul class="symptoms">
      ${g.symptoms
        .map(
          (x) => `<li class="symptom">
        <h3>${esc(x.sign)}</h3>
        <p>${esc(x.why)}</p>
        <p class="symptom__fix"><span>Usually fixed by:</span> ${x.fix.map((f) => `<a href="#${svcId(f)}">${esc(f)}</a>`).join("")}</p>
      </li>`
        )
        .join("")}
    </ul>
  </div>
</section>
<section class="section section--gray" aria-labelledby="path-title">
  <div class="wrap">
    <div class="section__head">
      <p class="eyebrow">${eyebrows[1]}</p>
      <h2 id="path-title">How air moves through your home</h2>
      <p class="lede">Your AC pulls air in, cools it and sends it back out to every room. Here is the path, in order.</p>
    </div>
    <ol class="air-path">${g.path.map((p) => `<li><h3>${esc(p.name)}</h3><p>${esc(p.text)}</p></li>`).join("")}</ol>
    <p class="air-path__note"><strong>Why this matters:</strong> dirt anywhere along this path gets carried into every room. That's why we clean the whole path, not just the vents you can see.</p>
  </div>
</section>
<section class="section" aria-labelledby="svc-title">
  <div class="wrap">
    <div class="section__head">
      <p class="eyebrow">${eyebrows[2]}</p>
      <h2 id="svc-title">Every service, explained simply</h2>
      <p class="lede">Prices depend on your home and your system, so the technician gives you the price in person before any work starts. ${esc(g.hepa)}</p>
    </div>
    <div class="estimate-note" id="${svcId(estimate.title)}">
      <h3>${esc(estimate.title)}</h3>
      ${estimate.benefit ? `<p class="svc-benefit"><strong>What you get:</strong> ${esc(estimate.benefit)}</p>` : ""}
      <p>${esc(estimate.body)}</p>
      <a class="btn btn--primary" href="#quote">Get a free estimate</a>
    </div>
    <div class="svc-details">${rest.map(card).join("")}</div>
  </div>
</section>
`;
};

const svcId = (title) => servicesGuide.details[title]?.id || "";
export const servicesPage = ({ base }) => {
  const g = servicesGuide;
  const [estimate, ...rest] = services;
  return `
${pageHero({
  base,
  eyebrow: "Our services",
  crumb: "Services",
  title: esc(g.hero.title),
  lede: esc(g.hero.lede),
  actions: `<div class="page-hero__actions"><a class="btn btn--primary" href="#symptoms">What are you noticing?</a><a class="btn btn--white" href="#quote">Get a free estimate</a></div>`,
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
      <p class="lede">Pick "Not sure yet" in the form. A technician looks at your system, explains what they find and gives you the price in person.</p>
    </div>
    ${quoteForm({ base })}
  </div>
</section>`;
};
