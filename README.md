# D&R Air Duct Cleaning website

The code for https://airductsouthflorida.com. **This repo is public: never add customer details, passwords, keys or partner invite links.**

## Edit it

1. Install [Node.js](https://nodejs.org) and clone this repo. There is nothing else to install.
2. Make your change in one of these places:
   - `src/data.mjs`: words, phone number, services, cities, FAQs, reviews
   - `src/templates.mjs`, `src/book.mjs`: page layouts
   - `src/blog-posts.mjs`: blog articles
   - `css/`, `js/`: styles and page behavior
   - `work/`: job photos and videos (the file name becomes the caption)
   - `partners.html`, `js/partners.js`, `css/partners.css`: partner portal screens
   - `netlify/functions/`: the AI chat and the partner portal server code
3. Run `node build.mjs`.
4. Preview it: `python3 -m http.server 8000 --directory site-to-upload`, then open http://localhost:8000. Chat and partner sign-in only work on Netlify.
5. Commit and push. Pull first, so you start from the latest version.

`index.html`, `locations/`, `blog/` and `site-to-upload/` are made by the build and are not in this repo. Don't edit them.

The forms send to the real leads sheet, even from a preview, so don't submit test requests.

More detail is in [HOW-TO-EDIT.md](HOW-TO-EDIT.md).

## Publish it

Pushing here does **not** change the live website. Daniel publishes with `Publish website.command` after pulling the latest version. See [HOW-TO-PUBLISH.md](HOW-TO-PUBLISH.md).
