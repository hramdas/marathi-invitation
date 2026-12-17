# मराठी लग्नपत्रिका · Marathit.in

A Marathi-first invitation maker for ten occasions. All edits and exports run in the browser. No application server, API key, sign-in, or cloud photo storage is required.

## Run locally

Use Node 22.12+ or 24 and npm.

```sh
npm ci
npm run dev
```

The first run builds gallery images locally with Skia. Wait for the Vite URL. Later runs reuse matching artwork. Run `npm run check` to exercise Marathi layout, date formatting, pagination, map validation, templates and sizes.

## Static hosting

- For the root of a Cloudflare Pages site run `npm run build` and use `dist` as the output directory.
- For https://marathit.in/invitation/ run `npm run build:invitation`. Mount **the contents** of `dist` at `/invitation/` on the existing host. Keep its directory structure and serve index.html for directory requests. Leave the existing domain root and other paths intact.
- Canonicals, structured metadata, social image URLs and the sitemap target the supplied final URL. Change the host in `prerender.tsx` before deploying to a different domain. Reference the invitation sitemap from the domain's root robots.txt or submit it in Search Console after deployment.
- Use HTTPS for clipboard, native share and service worker support. The offline cache includes the main wedding gallery and editor assets. Visit other pages before relying on them offline.

## Photo invitations

Select **फोटोसह** to see the six minimal portrait layouts alongside the original photo design. Sample portraits are fictional and appear only in the gallery and its full-screen preview. The editable draft starts without sample photos. Add the groom and bride separately, in either order. The groom stays on the left and the bride on the right. A shared couple photo can be used on its own or between them. Photo crops stay with the draft when the design changes.

## How it works

- `src/data.ts` holds occasion defaults and design-specific typography, colours and safe areas. `src/content.ts` supplies routes, guides and FAQs. The build writes static HTML for each route.
- `src/draw.ts` wraps Marathi text, calculates page breaks and paints cards. Preview and export use the same canvas. The PDF embeds PNGs, preserving glyph shaping. Text in these PDFs is rasterized. A5 is 1748 × 2480 pixels at 148 × 210 mm.
- `src/Editor.tsx` provides a short cover and a full invitation. Choose full for events, time, hosts and QR codes. Personal details are stored only on explicit draft save, in IndexedDB. One draft is retained per browser origin. Preferences use localStorage.
- The share button opens the device share menu where supported. Choose WhatsApp as the destination. Otherwise download the images and attach them manually. Google Maps links are encoded locally.
- Original SVG brand marks and ornaments are paired with generated WebP illustrations. Build-time samples use the bundled Fontsource packages. Marathi phonetic input can be used through the device keyboard.

## Release checks

Check Marathi conjuncts, export each target size, scan the location code, and proof a printed A5 page. Test native share and print on target iOS and Android devices. Browser support for these operating-system features varies.
