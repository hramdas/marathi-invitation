# मराठी लग्नपत्रिका · Marathit.in

A Marathi-first invitation maker for ten occasions. All edits and exports run in the browser. No application server, API key, sign-in, or cloud photo storage is required.

## Run locally

Use Node 24 and npm.

```sh
npm ci
npm run dev
```

The first run builds gallery images locally with Skia. Wait for the Astro URL. Later runs reuse matching artwork. Astro and TypeScript checks run before the layout tests. Run `npm run check` to exercise Marathi layout, date formatting, pagination, map validation, templates and sizes.

Refreshing the editor keeps the selected template, open section and preview state. The URL fragment identifies the design. Autosaved details and photos remain local to this browser. A copied URL opens the design without personal details. Turn off autosave to keep unsaved changes out of reload recovery.

## Cloudflare Workers deployment

Connect this repository to Cloudflare Workers Builds and set the production branch to `master`. Use the repository root, Worker name `marathi-invitation`, build command `npm run build:invitation` and deploy command `npx wrangler deploy`. The build reads Node 24 from `.node-version` and defaults to the canonical URL `https://marathit.in/invitation/`.

`wrangler.jsonc` serves the contents of `dist` under `/invitation/` and handles the exact `/invitation` path for the trailing slash redirect. The apex DNS record for `marathit.in` must be proxied by Cloudflare. Other paths on the domain keep their existing routing.

To verify locally without publishing, run the following after `npm ci`.

```sh
npm run build:invitation
npx wrangler deploy --dry-run
npx wrangler dev --local
```

Open `http://localhost:8787/invitation/` and test a nested page such as `/invitation/photo-lagna-patrika/`.

## Static hosting

- For a root deployment run `SITE_URL=https://example.com/ npm run build` with your actual canonical URL and use `dist` as the output directory.
- For https://marathit.in/invitation/ run `npm run build:invitation`. Mount **the contents** of `dist` at `/invitation/` on the existing host. Keep its directory structure and serve index.html for directory requests. Leave the existing domain root and other paths intact.
- Canonicals, structured metadata, social image URLs and the sitemap target the supplied final URL. The default is `https://marathit.in/invitation/`. Set `SITE_URL` to the full public URL including the path to override it. Reference the invitation sitemap from the domain's root robots.txt or submit it in Search Console after deployment.
- Use HTTPS for clipboard, native share and service worker support. Select **Save for offline use** at the bottom of a page to cache that page, its gallery, the wedding homepage and the editor including PDF and QR code tools. Wait for the confirmation before disconnecting.

## Static pages and search

Astro builds 144 routes in Marathi and another 144 under `/en/`. React renders the public gallery at build time. A small client script handles menus, favourites and filtering. Opening a design loads React and the editor on demand.

The 16 dedicated pages are defined in `src/landing.ts`. Each includes an editable sample and selected designs. Their URLs are relative to the deployment path.

- `maharashtrian-lagna-patrika/` shows 12 regional designs. Choose **महाराष्ट्रीय** in the gallery to filter by this collection. The original SVGs are generated at build time by `maharashtra-art.ts`.
- `marathi-wedding-invitation-card/` compares styles and includes joint family wording.
- `photo-lagna-patrika/` opens the portrait controls.
- `simple-lagna-patrika/` uses a short invitation.
- `traditional-marathi-lagna-patrika/` starts with a blessing.
- `marathi-wedding-invitation-pdf/` selects A5 print.
- `marathi-wedding-invitation-whatsapp/` selects 1080 × 1350.
- `lagna-patrika-format-in-marathi/` shows the complete invitation and section order.
- `save-the-date-marathi/`, `marathi-wedding-monogram/`, `marathi-wedding-banner/`, `marathi-wedding-countdown/` and `marathi-wedding-thank-you-card/` start in purpose-specific editors.
- `marathi-wedding-invitation-message/` includes Marathi messages to insert and copy.
- `personalized-marathi-invitations/` and `marathi-wedding-invitation-kit/` start with a card you can personalise before exporting.
- The wording guides `lagna-patrika-majkur/`, `lagna-patrika-mayna/` and `lagna-patrika-charolya/` link Marathi messages and verses directly to the editor.

All 107 designs also have individual pages under `templates/`. Both language versions offer Marathi invitations. The language switch links to the equivalent page. The sitemap includes 286 URLs with image references, omitting the two privacy pages. After each production build, `verify.ts` checks generated HTML, metadata, internal assets, presets, language alternates, sitemap coverage and the initial JavaScript budget. Verify the deployed URLs with Search Console and measure real mobile performance after release.

## Occasion galleries

The ten event galleries use ordered design IDs from `src/selection.ts` for previews, the editor, comparisons and offline downloads. Neutral artwork can appear in multiple galleries. The wedding collection includes its related ceremonies. If an older draft has an incompatible design, the editor uses the first suitable design and resets element positions while retaining the user's text and uploads.

The 18 illustrated invitations in `src/occasions.ts` include six animated designs for family events. Their artwork is stored in `public/occasions/`. Keep the ID, category and slug stable when adding templates. Run `npm run check` and `npm run build:invitation` to validate the assignments and regenerate previews.

## Matching cards and videos

Choose **पत्रिका + व्हिडिओ** or **Card + video** in the gallery, or visit `marathi-wedding-card-video-sets/` in Marathi or English. Choose **Image** or **Video** below the design picker. Switching between the two resets manual element offsets for the new frame and keeps wording, colours, event details and photo crops.

| Occasion | Image | Video |
| --- | --- | --- |
| Wedding | Ruby heirloom | Zari shimmer |
| Engagement | Engagement rings | Diamond orbit |
| Haldi | Haldi courtyard | Champa butterflies |
| Mehendi | Henna paisley | Mehendi mandalas |
| Sangeet | Dholki evening | Lantern concert |
| Reception | Lotus lake | Moonlit pond |

The wedding and reception pairs support two portrait frames. The SVG illustrations are generated locally by `set-art.ts`. The animation uses Canvas paths drawn in `src/motion.ts`. Keep the IDs in `src/sets.ts` stable for existing drafts.

## Animated invitations

Select **चित्रफीत** or **Films** in the gallery or visit `marathi-wedding-invitation-video/`. The 15 films include a Konkan postcard, a Marathi newspaper, a boarding pass, an unfolding Paithani scroll, an animated calendar and a cinema countdown. The three original films open with palace doors, mountain mist and a circular reveal. Use **Other events** to add, remove and edit ceremonies. Reception and dinner follow the wedding. Open **Photos and scenes** to replace a scene illustration, adjust its crop or restore the artwork. A ceremony photo follows that event when you move it. In the new films you can use a couple portrait or separate bride and groom photos on the opening frame. Sample photos are preview-only. Use the scene selector to jump, the speaker to preview the original instrumental score, and **Card** to check the static design. **Include music in MP4** controls the downloaded soundtrack independently. MP4 films are always vertical at 720 × 1280. Paper sizes, colour settings and manual placement apply to static output. The locally bundled illustrations, score and encoder work without an upload.

For the ten short wedding animations, select **अ‍ॅनिमेटेड** or **Animated** in the gallery, or open `animated-marathi-lagna-patrika/` in either language. Short animations use the same canvas motion effects in the gallery, editor and exports. The editor has a pause control. Reduced motion preferences disable autoplay.

For short animations, under **Download**, select **MP4 video** (H.264, 720 px wide, 20 fps) or **GIF** (looping, 480 px wide, 10 fps). Each page lasts six seconds without sound. All pages are included in order. The encoders load on demand and run locally. Cancel stops the export. To share a video on WhatsApp, attach the downloaded MP4. PNG, JPG and PDF remain static, and preview-only portraits stay out of all exports.

## Photo invitations

Select **फोटोसह** to see 16 photo designs, including the single couple portrait and full-photo designs. The editor shows the same fictional portraits as the gallery. Clear **Show sample photos** or upload a photo to hide them. Sample images stay out of drafts, downloads, prints and shared files. Add the groom and bride separately, in either order. The groom stays on the left and the bride on the right. A shared couple photo can be used on its own or between them. Photo crops stay with the draft when the design changes.

Under **Opening text → Ganesha icon**, choose **Upload custom image** to replace the emblem. The editor fits JPG, PNG or WebP images into the icon space, preserving transparency. **Restore default Ganesha** brings back the design’s original emblem. Custom images stay on your device.

## How it works

- `src/data.ts` holds occasion defaults and design-specific typography, colours and safe areas. `src/content.ts` supplies guides and FAQs. `src/site.ts` provides routing and metadata. The build writes static HTML for each route.
- `src/draw.ts` wraps Marathi text, calculates page breaks and paints cards. Preview and export use the same canvas. The PDF embeds PNGs, preserving glyph shaping. Text in these PDFs is rasterized. A5 is 1748 × 2480 pixels at 148 × 210 mm.
- `src/Editor.tsx` provides a short cover and a full invitation. Choose full for events, time, hosts and QR codes. The latest edits, including uploaded photos and custom backgrounds, are autosaved to IndexedDB after a short pause. Turn off Autosave on shared devices. Save draft keeps a separate copy. Use My invitations to restore or delete copies. Preferences use localStorage. Clearing site data removes saved cards.
- The share button opens the device share menu where supported. Choose WhatsApp as the destination. Otherwise download the images and attach them manually. Google Maps links are encoded locally.
- Original SVG brand marks and ornaments are paired with generated WebP illustrations. Build-time samples use the bundled Fontsource packages. The optional phonetic keyboard converts Latin text on a space or blur using local rules and a dictionary. Check names and spelling before sharing.

## Editor and local exports

- Compare three designs at once. The editor reuses your entered details. Adjust spacing with Fit one page. If the content is too long for a legible single page, check the warning and use the multi-page PDF. Move elements adjusts individual lines or artwork by dragging or using the arrows. Review positions after changes to the text.
- Remove photo background loads the self-hosted MediaPipe Selfie Segmentation model on demand. It needs WebGL. The offline download includes both WebAssembly variants (about 12 MB for segmentation alone). No model service or upload is used.
- Guest list accepts one name per line or the first column of a CSV or Excel .xlsx file (up to 5 MB). Export up to 100 people per ZIP, 140 characters per name. Review the first card before exporting. Guest lists are discarded when the tool closes.
- Wedding set generates traditional, photo, WhatsApp, Story, save-the-date, A5 PDF, countdown, text, banner, monogram and thank-you files. Add real photos in the editor first. The countdown is calculated for the current local calendar date when rendered. Download a new poster to update the day count.

## Release checks

Check Marathi conjuncts, export each target size, scan the location code, and proof a printed A5 page. Test native share and print on target iOS and Android devices. Browser support for these operating-system features varies.
