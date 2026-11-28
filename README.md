# Harbourlight Community Church

A website made with Appsolvo, built with React, Vite and Tailwind CSS.

## Run it on your computer

1. Install Node.js 22 or newer.
2. Run `npm install` in this folder.
3. Run `npm run dev` and open the address it shows.

Run `npm run check` to check the code for mistakes.

## Build it for hosting

Run `npm run build`. The finished site is in `dist/`: upload that folder to any static host. The site has 4 pages (/, /contact, /media, /sermons). Set your host to serve `index.html` for addresses it does not find, so every page opens directly.

## Forms

The contact form sends requests to your Appsolvo Requests inbox through `/api/site-inquiries`. That works on the site Appsolvo publishes. On another host the form shows an error until you point `sendInquiry` in `src/platform/site.ts` at your own form service.

## Where things are

- `src/` holds the pages and components. `site.json` lists the pages with their titles and descriptions.
- `site-info.json` holds your business details and the list of images, which are in `public/images/`.
- `src/platform/` and `site-info.json` are rewritten by Appsolvo from your workspace details each time you push.
