// "Book online" page (book.html): the free-estimate form, asked one question per screen.
// Same questions and the same data as the estimate form on the home page, sent to the same place.
// This is the link on the Google Business Profile "Book" button.
import { business, cities } from "./data.mjs";
import { head, esc } from "./templates.mjs";

const V = Date.now().toString(36);

// Each question: id, stepper section, title, type, options. "multi" = pick any, "single" = tap to go on.
export const bookQuestions = [
  { id: "services", section: 0, title: "What do you need cleaned?", hint: "Pick all that apply.", type: "multi", required: true,
    options: [["Air ducts"], ["Vent deep cleaning"], ["Dryer vent"], ["HVAC system"], ["Coil"], ["Blower"], ["Sanitizing / mold"], ["Not sure", "Not sure yet"]] },
  { id: "property", section: 1, title: "What type of property is it?", type: "single", required: true,
    options: [["House"], ["Townhouse"], ["Condo / apartment"], ["Business"]] },
  { id: "systems", section: 1, title: "How many AC systems do you have?", type: "single", required: true,
    options: [["1"], ["2"], ["3 or more"], ["Not sure"]] },
  { id: "vents", section: 1, title: "About how many vents?", hint: "A rough guess is fine.", type: "single", required: false,
    options: [["Under 10"], ["10–15"], ["16–25"], ["More than 25"], ["Not sure"]] },
  { id: "zip", section: 2, title: "What's your ZIP code?", type: "text", required: true,
    input: { inputmode: "numeric", autocomplete: "postal-code", maxlength: 5, placeholder: "e.g. 33021" } },
  { id: "city", section: 2, title: "Which city are you in?", type: "single", required: true,
    options: [...cities.map((c) => [c.name]), ["Other South Florida city"]] },
  { id: "timing", section: 2, title: "When would you like it done?", type: "single", required: true,
    options: [["As soon as possible"], ["This week"], ["In the next 2 weeks", "Next 2 weeks"], ["Just want an estimate"]] },
  { id: "name", section: 3, title: "What's your name?", type: "text", required: true,
    input: { autocomplete: "name", placeholder: "Full name" } },
  { id: "phone", section: 3, title: "What's the best phone number to reach you?", type: "text", required: true,
    input: { type: "tel", autocomplete: "tel", placeholder: "(954) 555-0123" } },
  { id: "email", section: 3, title: "What's your email?", hint: "We'll send your confirmation here.", type: "text", required: true,
    input: { type: "email", autocomplete: "email", placeholder: "you@example.com" } },
  { id: "notes", section: 3, title: "Anything we should know?", hint: "Optional: pets, allergies, gate code, best time to call…", type: "textarea", required: false },
  { id: "review", section: 4, title: "Review and send", type: "review" },
];

const sections = ["Service", "Your home", "Where & when", "Contact", "Review"];

const optionBtn = (q, [value, label = value]) =>
  `<button type="button" class="bk-opt" data-value="${esc(value)}" aria-pressed="false">${esc(label)}${
    q.type === "multi" ? `<span class="bk-opt__tick" aria-hidden="true">✓</span>` : ""
  }</button>`;

const inputAttrs = (o = {}) =>
  Object.entries({ type: "text", ...o }).map(([k, v]) => `${k}="${esc(String(v))}"`).join(" ");

const questionHtml = (q, i) => {
  let body = "";
  if (q.type === "multi" || q.type === "single")
    body = `<div class="bk-opts${q.options.length > 5 ? " bk-opts--grid" : ""}" role="group" aria-labelledby="bk-q-${q.id}">${q.options.map((o) => optionBtn(q, o)).join("")}</div>`;
  else if (q.type === "text")
    body = `<input class="bk-input" id="bk-in-${q.id}" name="${q.id}" ${inputAttrs(q.input)} aria-labelledby="bk-q-${q.id}">`;
  else if (q.type === "textarea")
    body = `<textarea class="bk-input" id="bk-in-${q.id}" name="${q.id}" rows="4" aria-labelledby="bk-q-${q.id}"></textarea>`;
  else if (q.type === "review")
    body = `<dl class="bk-summary" data-summary></dl>
      <label class="bk-consent"><input type="checkbox" name="consent" value="yes">
        <span>I agree that ${esc(business.name)} may contact me by call or text about my estimate. Message and data rates may apply. Reply STOP to opt out.</span></label>
      <p class="bk-note">We'll call or text to confirm a time. Your price is given in person before any work starts, and every job includes a before &amp; after photo collage.</p>`;
  const showNext = q.type !== "single";
  return `
  <section class="bk-q" data-q="${q.id}" data-index="${i}" data-type="${q.type}" data-required="${q.required ? 1 : 0}" data-section="${q.section}"${i ? " hidden" : ""}>
    <h1 class="bk-q__title" id="bk-q-${q.id}" tabindex="-1">${esc(q.title)}</h1>
    ${q.hint ? `<p class="bk-q__hint">${esc(q.hint)}</p>` : ""}
    ${body}
    <p class="bk-error" role="alert"></p>
    ${showNext ? `<button type="button" class="btn btn--primary btn--wide bk-next" data-next>${q.type === "review" ? "Request my free estimate" : q.required ? "Continue" : "Continue"}</button>` : ""}
    ${!q.required && q.type !== "review" && q.type !== "single" ? `<button type="button" class="bk-skip" data-skip>Skip</button>` : ""}
  </section>`;
};

export const bookPage = () => `${head({
  base: "",
  title: `Book Online: Free Estimate | ${business.name}`,
  description: `Book a free air duct, dryer vent or HVAC cleaning estimate with ${business.name} in under a minute. Serving ${business.counties}.`,
}).replace("</head>", `<link rel="stylesheet" href="css/book.css?v=${V}">\n<link rel="canonical" href="https://airductsouthflorida.com/book">\n</head>`)}
<div class="bk">
  <header class="bk-head">
    <div class="bk-head__in">
      <a href="index.html" class="bk-head__logo"><img src="images/logo.png" alt="${esc(business.name)} home" width="400" height="175"></a>
      <div class="bk-head__text">
        <strong>${esc(business.name)}</strong>
        <span>Book a free estimate · ${esc(business.region || "South Florida")}</span>
      </div>
      <a class="bk-head__call" href="tel:${business.phoneHref}">Call ${esc(business.phoneDisplay)}</a>
    </div>
  </header>

  <main id="main" class="bk-main">
    <ol class="bk-steps" aria-label="Progress">
      ${sections.map((s, i) => `<li class="bk-step${i === 0 ? " is-current" : ""}" data-section="${i}"><span class="bk-step__dot" aria-hidden="true"></span><span class="bk-step__label">${esc(s)}</span></li>`).join("")}
    </ol>
    <p class="bk-count" aria-live="polite">Question <span data-num>1</span> of ${bookQuestions.length - 1}</p>

    <form class="bk-card" id="book" novalidate>
      ${bookQuestions.map(questionHtml).join("")}
      <section class="bk-done" hidden tabindex="-1">
        <span class="bk-done__icon" aria-hidden="true">✓</span>
        <h1>Request sent</h1>
        <p>Thanks! We'll reach out shortly to schedule your free estimate. Need it faster? Call <a href="tel:${business.phoneHref}">${esc(business.phoneDisplay)}</a>.</p>
        <a class="btn btn--primary" href="index.html">Back to our website</a>
      </section>
    </form>

    <div class="bk-foot">
      <button type="button" class="btn btn--quiet" data-back hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4M11 5l-7 7 7 7"/></svg>Back</button>
      <p class="bk-trust"><span aria-hidden="true">★★★★★</span> ${esc(business.googleRating || "5.0")} on Google · Free estimate · Before &amp; after photos included</p>
    </div>
  </main>
</div>
<script>window.DR_BOOK_TOTAL=${bookQuestions.length};</script>
<script src="js/config.js?v=${V}"></script>
<script src="js/book.js?v=${V}" defer></script>
<script src="js/chat.js?v=${V}" data-phone="${esc(business.phoneDisplay)}" data-tel="${business.phoneHref}" defer></script>
</body>
</html>
`;
