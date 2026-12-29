# How to edit the D&R website

Everything you'd want to change is in one of three places. After any change, **double-click `Rebuild website.command`** in this folder. Then open `index.html` to see the result.

The first time you double-click it, macOS may block it. If so, right-click the file, choose **Open**, then **Open** again.

---

## 1. Words, phone number, cities and FAQs: `src/data.mjs`

Open `src/data.mjs` in TextEdit or any text editor. Only change the text **inside the quotes**.

| To change | Look for |
|---|---|
| Phone number | `phoneDisplay` (how it's shown) and `phoneHref` (digits only, starting with +1) |
| Email, hours, tagline | `email`, `hours`, `tagline` |
| Services | the `services` list: each has a `title`, `body` and `photo` (leave `photo` empty to show an icon instead) |
| About section | `about`: the `title`, `paragraphs` and checklist `points` |
| Get to know us (Daniel & Eli) | `team`: each person's `name`, `role`, `bio` paragraphs and `photo`. Put photos in the `team` folder and set `photo: "team/daniel.jpg"`. Portrait photos look best. |
| FAQ questions | the `faqs` list: each has a `q` (question) and `a` (answer) |
| City pages | the `cities` list: `intro`, `neighborhoods`, and one local `faq` each |

To **add a city page**, copy one whole city block from `{` to `},`, paste it below, and change the `slug` (the page's web address, like `coral-springs`), `name`, `county` and text.

Keep the commas and quote marks as they are. If the rebuild shows an error, it's almost always a missing `"` or `,` near the line it mentions.

## 2. Job photos and videos (Our Work page): the `work` folder

Drop files into `work/`, then rebuild. The **file name becomes the caption**, so name files the way you want them labelled:

| File name | Shows up as |
|---|---|
| `kitchen-vent-before.jpg` **and** `kitchen-vent-after.jpg` | A before & after slider called "Kitchen vent" |
| `attic-duct-before.jpg` (no matching -after) | A photo marked "Before" |
| `new-filter-installed.jpg` | A job photo |
| `mold-around-a-ceiling-vent.mp4` | A video |

- Use dashes between words. The first letter is capitalized for you, and the rest stays as you typed it (so `HEPA` stays `HEPA`).
- Photos: `.jpg`, `.png` or `.webp`. Videos: `.mp4` works everywhere. iPhone `.mov` videos may not play in Chrome, so export or convert them to `.mp4` first.
- Keep videos short (under 30 seconds) so the page loads fast.
- To remove something, delete the file and rebuild.

The before & after section appears automatically once you have at least one `-before`/`-after` pair. The city pages show the first three photos with a link to the Our Work page.

## 3. Logos: the `logo` folder

All logos have transparent backgrounds, so you can use them anywhere: flyers, truck wraps, social media, invoices.

| File | Use it for |
|---|---|
| `dr-logo-full.png` | Full logo with phone number and tagline |
| `dr-logo-no-phone.png` | Logo without the phone number and tagline (used on the website) |
| `dr-duck.png` | Just the duck (used as the browser tab icon) |
| `dr-logo-original.png` | The logo exactly as you sent it |
| `previous-version/` | The older logo files, kept just in case |
| `dr-duck.png` | The duck on its own (favicon, form progress bar, profile pictures) |

**Note:** the full logos still have the placeholder number **(954) 555-0123** baked into the artwork. Use the "no-phone" versions until the logo is redrawn with your real number.

To change the website logo, replace `images/logo.png` with a new file of the same name. No rebuild is needed.

---

## Before going live

- [ ] Real phone number and email in `src/data.mjs`
- [x] Real reviews: added. To add more, put them at the top of `reviews` in `src/data.mjs` and rebuild.
- [ ] Before & after pairs in `work/`
- [ ] Check the "How it works" wording matches how you work (same-day quotes, texting the day before)

## The quote form (already connected)

Quote requests go to your Google Sheet. The address is in `js/config.js`. Each lead is tagged with its city, the page it came from, and any ad tracking codes (`utm_source`, `gclid`).

If you edit the Apps Script later, publish the change with **Deploy → Manage deployments → pencil icon → Version: New version → Deploy**, so the address stays the same.

## For a developer

`node build.mjs` generates `index.html`, `our-work.html` and `locations/*.html` from `src/data.mjs` and `src/templates.mjs`. Don't edit the generated HTML directly, because the next build overwrites it. Styles are in `css/styles.css`, and the form logic is in `js/main.js`.

## Pages behind the homepage boxes
"What are you noticing at home?" opens `/services`, "How air moves" opens `/how-your-ac-works`, "Every service" opens step 3 of `/services`, and the last box opens `/free-estimate`. The title Google shows for `/how-your-ac-works` is in `sectionPages` in `build.mjs`; the words are in `src/data.mjs`.

## Careers page (careers.html)

- The roles, the intro and the "What matters to us" list are in `careers` in `src/data.mjs`. Edit them, then double-click **Rebuild website.command**.
- Applications go to the same Google Sheet as estimate requests, but to a separate tab called **Applications**. For that to work, the Apps Script in your sheet must be the version in `google-apps-script.js` (see the steps at the top of that file). Until you update it, applications land in your leads tab with most columns blank.
- To hide the "We're hiring" strip on the home page, delete the `hiringBand({ base }),` line in `build.mjs` and rebuild.

## About Us page (about.html)

- The page heading, intro and "Our story" paragraphs are in `aboutPage` in `src/data.mjs`.
- Daniel's and Eli's bios, roles, facts and photos come from `team` (the same data as the home page preview).
- To add Eli's photo: put it in the `team` folder as `eli.jpg` and set `photo: "team/eli.jpg"` for Eli. Use `photoFocus` (for example `"50% 30%"`) to choose which part of a photo stays in view.
- Add your license number in `business.license` and it appears in the footer.
- The "What you can expect from us" list uses the `whyUs` list.
