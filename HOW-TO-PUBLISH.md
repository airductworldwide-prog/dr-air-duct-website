# How to put the D&R website online

**The site is live at https://dr-airduct-cleaning.netlify.app**

To publish changes: edit the site, then double-click **Publish website.command**. It rebuilds the site and uploads it. (The first time on a new computer it may ask you to log in to Netlify.)

---

**About the chat box:** always publish with **Publish website.command** (or ask Claude). Dragging the `site-to-upload` folder onto Netlify leaves out the AI part (`netlify/functions/chat`), so the chat would only tell people to call. The chat uses the monthly Netlify credits and stops itself at the limit set by `MONTHLY_CREDITS` in `netlify/functions/chat/chat.mjs`. Its answers come from `src/data.mjs`.

---

**About the partner portal** (airductsouthflorida.com/partners): it also needs **Publish website.command**, because sign-in runs on `netlify/functions/partners`. The first D&R account is created with the link in "Partner portal - owner setup link (private).txt". That link works once; delete the file afterward. Partner and customer information is stored in Netlify, not in this folder. Test copies of the site keep their own separate information.

---

## Doing it by hand instead (free, about 5 minutes)

We use **Netlify**. It's free for a site like this, and you publish by dragging a folder.

## Before you publish

- [ ] Replace the placeholder phone number **(954) 555-0123** with the real one (`phoneDisplay` and `phoneHref` in `src/data.mjs`), then double-click **Rebuild website.command**.
- [ ] Optional: Eli's photo and your license number (see HOW-TO-EDIT.md).

## First time

1. Go to **app.netlify.com/signup** and make a free account (email, Google or GitHub).
2. After signing in, go to **app.netlify.com/drop**.
3. In Finder, open this project folder and find the folder **`site-to-upload`**.
4. Drag the whole `site-to-upload` folder onto the Netlify page, into the box that says "Drag and drop your site output folder here".
5. Wait about a minute. Netlify gives you a live link like `https://random-name-123.netlify.app`. Open it and check the site.
6. Give it a nicer name: **Site configuration → Change site name**, for example `dr-airduct` → `https://dr-airduct.netlify.app`.

## Use your own domain (for example draairductcleaning.com)

1. In Netlify, open your site → **Domain management → Add a domain**.
2. Buy a new domain there, or enter one you already own and follow the steps Netlify shows to point it at Netlify.
3. Netlify turns on the secure padlock (HTTPS) automatically. It can take up to a day to start working everywhere.

## Updating the site later

1. Make your changes (`src/data.mjs`, photos in `work/` or `team/`).
2. Double-click **Rebuild website.command**. This refreshes the `site-to-upload` folder.
3. In Netlify, open your site → **Deploys** tab, and drag the `site-to-upload` folder onto the box at the bottom of that page.

The new version is live within a minute. Old versions stay listed under Deploys, so you can roll back with one click if something looks wrong.

## After it's live

- Send a test estimate request from the live site and check it lands in your Google Sheet.
- Add the website link to your Google Business profile.
