# Shiftora website

The public homepage for Shiftora. It is a static page, separate from the app: nothing here changes the platform or any company's setup (such as the JUFA one).

- `index.html`: the whole page (styles and script inline, logo as inline SVG).
- `fonts/`: Inter, served from here instead of Google Fonts (no third-party requests, GDPR friendly). Licence: SIL Open Font License, see `OFL.txt`.

## Publish

Upload the folder to any static host (Netlify, Cloudflare Pages, S3, nginx). The buttons link to `/demo/` and `/` (sign in): serve the site on the same domain as the app, or change those links to the app's address, e.g. `https://app.shiftora.com/demo/`.

The hero mock-up uses a made-up hotel and people; the page says so under it.
