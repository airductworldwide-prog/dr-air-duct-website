// Builds the static site: index.html, our-work.html and one page per city in /locations.
// Run with: node build.mjs
import { writeFileSync, readFileSync, mkdirSync, readdirSync, rmSync, cpSync, existsSync } from "node:fs";
import { business, cities, extraCityPages, estimateInfo, cityPhotos } from "./src/data.mjs";
import { blogPosts } from "./src/blog-posts.mjs";
import { bookPage } from "./src/book.mjs";
import { videosPageBody,
  head, header, footer, hero, homeHero, homeHeroHead, estimatePage, estimateHead, estimateUrl, servicesSection, processSection, servicesPage, servicesHead, servicesHome, servicesPath,
  reviewsSection, faqSection, areaSection, workPage, workTeaser, aboutSection, whyUsSection, hiringBand, careersPage, aboutPageBody, esc,
} from "./src/templates.mjs";

/* ---------- Read the /work folder ----------
   - "kitchen-vent-before.jpg" + "kitchen-vent-after.jpg"  -> before & after slider
   - "something-before.jpg" with no matching -after       -> photo marked Before
   - any other photo                                       -> job photo
   - .mp4 / .webm / .mov                                   -> video
   The caption comes from the file name: "mold-around-a-ceiling-vent.mp4" -> "Mold around a ceiling vent". */
const label = (stem) => {
  const s = stem.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
};
const readWork = () => {
  const files = readdirSync("work").filter((f) => !f.startsWith(".")).sort();
  const isImg = (f) => /\.(jpe?g|png|webp|avif|gif)$/i.test(f);
  const isVid = (f) => /\.(mp4|webm|mov|m4v)$/i.test(f);
  const stem = (f) => f.replace(/\.[^.]+$/, "");
  const work = { pairs: [], befores: [], photos: [], videos: [] };
  const used = new Set();
  for (const f of files.filter(isImg)) {
    const m = stem(f).match(/^(.*?)[-_ ]before$/i);
    if (!m) continue;
    const after = files.find((g) => isImg(g) && stem(g).toLowerCase() === `${m[1]}-after`.toLowerCase());
    if (after) {
      work.pairs.push({ before: `work/${f}`, after: `work/${after}`, label: label(m[1]) });
      used.add(after);
    } else {
      work.befores.push({ src: `work/${f}`, label: label(m[1]) });
    }
    used.add(f);
  }
  for (const f of files) {
    if (used.has(f)) continue;
    if (isImg(f) && !/[-_ ]after$/i.test(stem(f))) work.photos.push({ src: `work/${f}`, label: label(stem(f)) });
    if (isImg(f) && /[-_ ]after$/i.test(stem(f))) work.photos.push({ src: `work/${f}`, label: label(stem(f).replace(/[-_ ]after$/i, "") + " after cleaning") });
    if (isVid(f)) work.videos.push({ src: `work/${f}`, label: label(stem(f)) });
  }
  return work;
};
const work = readWork();

const home = () => {
  const base = "";
  return [
    head({
      base,
      title: `Air Duct Cleaning in South Florida | ${business.name}`,
      description: `Air duct, AC coil and dryer vent cleaning across ${business.counties}. Get a free estimate from ${business.name}.`,
      extra: homeHeroHead({ base }) + servicesHead({ base }),
    }),
    header({ base }),
    `<main id="main">`,
    homeHero({
      base,
      lines: ["Cleaner air,", "fresher home"],
      heading: "Cleaner and Fresher South&nbsp;Florida Air",
      body: "In South Florida, the AC runs almost all year, so the same air keeps moving through your ducts. Dust, pet hair and dander build up inside, and our humidity helps musty smells settle in. Then every time the AC turns on, some of that can blow back into your rooms. We clean it all out.",
    }),
    servicesHome({ base }),
    aboutSection({ base }),
    hiringBand({ base }),
    reviewsSection(),
    faqSection(),
    `</main>`,
    footer({ base }),
  ].join("\n");
};

const workLanding = () => {
  const base = "";
  return [
    head({
      base,
      title: `Our Work: Before & After Photos and Videos | ${business.name}`,
      description: `Before and after photos and videos from real ${business.name} jobs across ${business.counties}.`,
    }),
    header({ base, current: "our-work" }),
    `<main id="main">`,
    workPage({ base, work }),
    `</main>`,
    footer({ base }),
  ].join("\n");
};

const aboutLanding = () => {
  const base = "";
  return [
    head({
      base,
      title: `About Us: Meet Daniel | ${business.name}`,
      description: `Meet the owners of ${business.name}, a local air duct cleaning company serving ${business.counties}.`,
    }),
    header({ base, current: "about" }),
    `<main id="main" class="about-page">`,
    aboutPageBody({ base }),
    `</main>`,
    footer({ base }),
  ].join("\n");
};

const videosLanding = () => {
  const base = "";
  return [
    head({
      base,
      title: `Videos | ${business.name}`,
      description: `Short videos from ${business.name} about air duct cleaning in South Florida and how to get a free estimate.`,
    }),
    header({ base, current: "videos" }),
    `<main id="main">`,
    videosPageBody({ base }),
    `</main>`,
    footer({ base }),
  ].join("\n");
};

const estimateLanding = () => {
  const base = "";
  return [
    head({
      base,
      title: `Free Estimate Form | ${business.name}`,
      description: `Request a free air duct, dryer vent or HVAC cleaning estimate from ${business.name}. Serving ${business.counties}. Takes about a minute.`,
      extra: estimateHead({ base }),
    }).replace("<body>", '<body class="fn-page">'),
    estimatePage({ base }),
  ].join("\n");
};

const careersLanding = () => {
  const base = "";
  return [
    head({
      base,
      title: `Careers: Join Our Team | ${business.name}`,
      description: `${business.name} is hiring technicians, helpers and subcontractors across ${business.counties}. Apply online.`,
    }),
    header({ base, current: "careers" }),
    `<main id="main">`,
    careersPage({ base }),
    `</main>`,
    footer({ base }),
  ].join("\n");
};

/* "Serving ..." section on every city page: copy + neighborhoods on the left, a photo of the city on the right. */
const localSection = ({ base, city, title, lede }) => {
  const ph = cityPhotos[city.slug];
  const credit = ph?.credit
    ? `<small class="local__credit">Photo: <a href="${ph.credit.source}" target="_blank" rel="noopener">${esc(ph.credit.author)}</a>, <a href="${ph.credit.licenseUrl}" target="_blank" rel="noopener">${esc(ph.credit.license)}</a>, via Wikimedia Commons (resized)</small>`
    : "";
  return `<section class="section local" aria-labelledby="local-title">
      <div class="wrap local__grid${ph ? " local__grid--photo" : ""}">
        <div>
          <h2 id="local-title">${title}</h2>
          <p class="lede">${lede}</p>
          <ul class="local__hoods">${city.neighborhoods.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
        </div>
        ${ph ? `<figure class="local__photo">
          <img src="${base}${ph.src}" alt="${esc(ph.alt)}" width="1200" height="800" loading="lazy">
          <figcaption><span>${esc(ph.caption)}</span>${credit}</figcaption>
        </figure>` : ""}
      </div>
    </section>`;
};

const cityPage = (city) => {
  const base = "../";
  return [
    head({
      base,
      title: `Air Duct Cleaning in ${city.name}, FL | ${business.name}`,
      description: `Air duct, AC coil and dryer vent cleaning in ${city.name}, ${city.county}. Free estimates from ${business.name}.`,
    }),
    header({ base, current: city.slug }),
    `<main id="main">`,
    hero({ base, city, bg: cityPhotos[city.slug]?.src, heading: `Air duct cleaning in ${esc(city.name)}`, body: esc(city.intro) }),
    localSection({ base, city, title: `Serving all of ${esc(city.name)}`, lede: `We work in homes, condos and businesses throughout ${esc(city.name)} and the rest of ${esc(city.county)}, including:` }),
    servicesSection({ base }),
    workTeaser({ base, work }),
    reviewsSection(),
    faqSection([city.faq]),
    areaSection({ base, exclude: city.slug }),
    `</main>`,
    footer({ base }),
  ].join("\n");
};

/* Extra city page (not in the menu): same layout as the other city pages, with its own copy
   and a "What happens at your free estimate?" section that points to the estimate form. */
const extraCityPage = (city) => {
  const base = "../";
  return [
    head({ base, title: city.title, description: city.description }),
    header({ base, current: city.slug }),
    `<main id="main">`,
    hero({ base, city, bg: cityPhotos[city.slug]?.src, heading: esc(city.heading), body: esc(city.intro) }),
    localSection({ base, city, title: esc(city.localTitle), lede: esc(city.localLede) }),
    `<style>
      .est-steps { list-style: none; margin: 1.75rem 0 2rem; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.25rem; counter-reset: est; }
      .est-steps li { counter-increment: est; background: var(--white); border: 1px solid var(--line); border-radius: var(--radius); padding: 1.35rem 1.25rem 1.25rem; }
      .est-steps li::before { content: counter(est); display: inline-grid; place-items: center; width: 2rem; height: 2rem; border-radius: 50%; background: var(--orange); color: var(--navy); font-weight: 800; margin-bottom: 0.75rem; }
      .est-steps h3 { margin: 0 0 0.35rem; }
      .est-steps p { margin: 0; color: var(--muted, #555); }
      @media (max-width: 900px) { .est-steps { grid-template-columns: 1fr; } }
    </style>
    <section class="section section--gray" aria-labelledby="estimate-title">
      <div class="wrap">
        <div class="section__head">
          <p class="eyebrow">Free estimate</p>
          <h2 id="estimate-title">${esc(estimateInfo.title)}</h2>
          <p class="lede">${esc(city.estimateLede)}</p>
        </div>
        <ol class="est-steps">${estimateInfo.cards.map((st) => `<li><h3>${esc(st.title)}</h3><p>${esc(st.text)}</p></li>`).join("")}</ol>
        <a class="btn btn--primary btn--lg" href="${estimateUrl(base)}">${esc(estimateInfo.button)}</a>
      </div>
    </section>`,
    servicesSection({ base }),
    workTeaser({ base, work }),
    reviewsSection(),
    faqSection([city.faq]),
    areaSection({ base, exclude: city.slug, extra: extraCityPages }),
    `</main>`,
    footer({ base }),
  ].join("\n");
};

/* Homepage sections with a page of their own. The key is the address: /how-your-ac-works */
const sectionPages = {
  "how-your-ac-works": { nav: "services", title: "How Your AC Works", description: "How air moves through your home, in five simple steps: return vent, air handler, blower, coil, and ducts and vents.", body: servicesPath({ base: "" }) },
};
for (const [slug, pg] of Object.entries(sectionPages))
  writeFileSync(`${slug}.html`, [
    head({ base: "", title: `${pg.title} | ${business.name}`, description: pg.description, extra: servicesHead({ base: "" }) }),
    header({ base: "", current: pg.nav }),
    `<main id="main">`, pg.body, `</main>`,
    footer({ base: "" }),
  ].join("\n"));

writeFileSync("index.html", home());
writeFileSync("our-work.html", workLanding());
writeFileSync("careers.html", careersLanding());
writeFileSync("free-estimate.html", estimateLanding());
writeFileSync("book.html", bookPage());
writeFileSync("about.html", aboutLanding());
writeFileSync("videos.html", videosLanding());
writeFileSync(
  "services.html",
  [
    head({ base: "", title: `Services: What Each One Fixes | ${business.name}`, description: `Not sure what your home needs? See common signs, how air moves through your AC, and what each ${business.name} service does, in plain words. Free estimates.`, extra: servicesHead({ base: "" }) }),
    header({ base: "", current: "services" }),
    `<main id="main">`,
    servicesPage({ base: "" }),
    `</main>`,
    footer({ base: "" }),
  ].join("\n")
);
mkdirSync("locations", { recursive: true });
for (const c of cities) writeFileSync(`locations/${c.slug}.html`, cityPage(c));
for (const c of extraCityPages) writeFileSync(`locations/${c.slug}.html`, extraCityPage(c));

/* ---------- Blog (blog.dandrairductandhvac.com) ----------
   Built into the "blog" folder and served on the blog address by a rewrite in _redirects.
   Because the pages are shown on another address, every link to the main site and every
   stylesheet, script and image uses the full https://airductsouthflorida.com/ address. */
const SITE = "https://airductsouthflorida.com/";
const BLOG = "https://blog.dandrairductandhvac.com/";
const BLOG_IMG = `${SITE}images/blog/`;
const blogDate = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const blogHead = ({ title, description, path, image, ld }) =>
  head({ base: SITE, title, description }).replace(
    "</head>",
    `<link rel="canonical" href="${BLOG}${path}">
<meta property="og:type" content="${path ? "article" : "website"}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${BLOG}${path}">
${image ? `<meta property="og:image" content="${BLOG_IMG}${image}">\n` : ""}<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>`
  );
const postCard = (p, h = "h2") => `
<article class="post-card">
  <a class="post-card__img" href="/${p.slug}" tabindex="-1" aria-hidden="true"><img src="${BLOG_IMG}${p.image}" alt="" loading="lazy" width="1216" height="640"></a>
  <div class="post-card__body">
    <p class="post-card__date"><time datetime="${p.published}">${blogDate(p.published)}</time></p>
    <${h} class="post-card__title"><a href="/${p.slug}">${esc(p.title)}</a></${h}>
    <p class="post-card__text">${esc(p.description)}</p>
    <a class="post-card__more" href="/${p.slug}" aria-hidden="true" tabindex="-1">Read more</a>
  </div>
</article>`;
const blogCta = () => `
<aside class="post-cta">
  <h2>Get a free in-person estimate</h2>
  <p>A D&amp;R technician checks your system, explains what they find and gives you the price before any work starts.</p>
  <div class="post-cta__actions">
    <a class="btn btn--primary" href="${estimateUrl(SITE)}">Request a free estimate</a>
    <a class="btn" href="tel:${business.phoneHref}">Call ${esc(business.phoneDisplay)}</a>
  </div>
</aside>`;
const blogIndex = () => [
  blogHead({
    title: "D&R Air Duct Cleaning Blog | Air Duct Tips for South Florida",
    description: "Guides from D&R Air Duct Cleaning on air duct cleaning, dryer vents and indoor air for South Florida homes.",
    path: "",
    ld: { "@context": "https://schema.org", "@type": "Blog", name: "D&R Air Duct Cleaning Blog", url: BLOG, publisher: { "@type": "Organization", name: business.name, url: SITE } },
  }),
  header({ base: SITE, current: "blog" }),
  `<main id="main">
<section class="page-hero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${SITE}">Home</a><span aria-hidden="true">/</span><span aria-current="page">Blog</span></nav>
    <p class="eyebrow eyebrow--light">D&amp;R Blog</p>
    <h1>Air duct tips for South Florida homes</h1>
    <p class="lede">Straight answers about air duct cleaning, dryer vents and the air in your home.</p>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="post-grid">${blogPosts.map((p) => postCard(p)).join("")}</div>
  </div>
</section>
<section class="section section--gray"><div class="wrap">${blogCta()}</div></section>
</main>`,
  footer({ base: SITE }),
].join("\n");
const blogPost = (p) => {
  const others = blogPosts.filter((o) => o.slug !== p.slug).slice(0, 3);
  const ld = [
    { "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.description, url: `${BLOG}${p.slug}`,
      image: [`${BLOG_IMG}${p.image}`], datePublished: p.published, dateModified: p.modified,
      author: { "@type": "Organization", name: business.name, url: SITE }, publisher: { "@type": "Organization", name: business.name, url: SITE } },
    ...(p.faq.length ? [{ "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] : []),
  ];
  return [
    blogHead({ title: p.seoTitle, description: p.description, path: p.slug, image: p.image, ld }),
    header({ base: SITE, current: "blog" }),
    `<main id="main">
<article class="post">
  <header class="post__head wrap">
    <nav class="crumbs crumbs--dark" aria-label="Breadcrumb"><a href="${SITE}">Home</a><span aria-hidden="true">/</span><a href="/">Blog</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.title)}</span></nav>
    <h1>${esc(p.title)}</h1>
    <p class="post__meta">By D&amp;R Air Duct Cleaning · <time datetime="${p.published}">${blogDate(p.published)}</time></p>
  </header>
  <figure class="post__cover wrap"><img src="${BLOG_IMG}${p.image}" alt="" width="1216" height="640"></figure>
  <div class="post__body wrap">
    ${p.body.replaceAll("{IMG}", BLOG_IMG)}
    ${blogCta()}
  </div>
</article>
<section class="section section--gray">
  <div class="wrap">
    <div class="section__head"><h2>You might also like</h2></div>
    <div class="post-grid">${others.map((o) => postCard(o, "h3")).join("")}</div>
  </div>
</section>
</main>`,
    footer({ base: SITE }),
  ].join("\n");
};
mkdirSync("blog", { recursive: true });
writeFileSync("blog/index.html", blogIndex());
for (const p of blogPosts) writeFileSync(`blog/${p.slug}.html`, blogPost(p));
// Served as blog.dandrairductandhvac.com/sitemap.txt (the blog rewrite maps it to /blog/sitemap.txt).
writeFileSync("blog/sitemap.txt", [BLOG, ...blogPosts.map((p) => `${BLOG}${p.slug}`)].join("\n") + "\n");

/* ---------- Google: canonical addresses, sitemaps and robots.txt ----------
   Netlify serves each page at two addresses (/about and /about.html). The canonical tag tells
   Google which one to index. The sitemaps are built from the same list, so a new page is added
   to Google's list automatically. */
const today = new Date().toISOString().slice(0, 10);
const mainPages = [
  ["index.html", ""],
  ["services.html", "services"],
  ["free-estimate.html", "free-estimate"],
  ["about.html", "about"],
  ["our-work.html", "our-work"],
  ["videos.html", "videos"],
  ["careers.html", "careers"],
  ...Object.keys(sectionPages).map((slug) => [`${slug}.html`, slug]),
  ...[...cities, ...extraCityPages].map((c) => [`locations/${c.slug}.html`, `locations/${c.slug}`]),
];
for (const [file, path] of mainPages) {
  const html = readFileSync(file, "utf8");
  if (!html.includes('rel="canonical"'))
    writeFileSync(file, html.replace("</head>", `<link rel="canonical" href="${SITE}${path}">\n</head>`));
}
const sitemapXml = (urls) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n") +
  `\n</urlset>\n`;
const mainUrls = mainPages.map(([, path]) => `${SITE}${path}`);
writeFileSync("sitemap.xml", sitemapXml(mainUrls));
writeFileSync("sitemap.txt", mainUrls.join("\n") + "\n");
writeFileSync("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
// The blog address shows the /blog folder, so its robots.txt and sitemap.xml live there.
const blogUrls = [BLOG, ...blogPosts.map((p) => `${BLOG}${p.slug}`)];
writeFileSync("blog/sitemap.xml", sitemapXml(blogUrls));
writeFileSync("blog/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${BLOG}sitemap.xml\n`);

console.log(
  `Built index.html, about.html, our-work.html, careers.html and ${cities.length} location pages. ` +
  `Our Work: ${work.pairs.length} before/after pairs, ${work.videos.length} videos, ${work.befores.length + work.photos.length} photos.`
);

/* ---------- Upload-ready copy ----------
   "site-to-upload" holds only the public website files. Drag this folder onto Netlify to publish. */
const OUT = "site-to-upload";
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
for (const f of ["index.html", "about.html", "our-work.html", "careers.html", "videos.html", "services.html", "free-estimate.html", "book.html", "partners.html", ...Object.keys(sectionPages).map((slug) => `${slug}.html`)]) cpSync(f, `${OUT}/${f}`);
for (const d of ["locations", "blog", "css", "js", "images", "work"]) cpSync(d, `${OUT}/${d}`, { recursive: true, filter: (p) => !p.endsWith(".DS_Store") });
mkdirSync(`${OUT}/team`);
for (const f of readdirSync("team")) if (!f.includes("original") && !f.startsWith(".")) cpSync(`team/${f}`, `${OUT}/team/${f}`);
for (const f of ["sitemap.txt", "sitemap.xml", "robots.txt"]) cpSync(f, `${OUT}/${f}`);
if (existsSync("_redirects")) cpSync("_redirects", `${OUT}/_redirects`);
console.log(`Upload-ready site is in the "${OUT}" folder.`);
