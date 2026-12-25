# Cafe multi-page website

A calm, magazine-style five-page cafe website built with React, Vite, React Router, and TypeScript.

## Pages

- `/` — Home (room photo, hours, address, directions, 3 house favourites, About note, 3-photo gallery strip)
- `/menu` — Printed-card menu sheet with sticky category links (no search, filters, or cart)
- `/about` — Short editorial story blocks interleaved with photographs, who runs the cafe, what makes it special, optional timeline
- `/gallery` — Uneven photo grid grouped under Inside, Food and drink, and Outside with a keyboard-accessible lightbox
- `/contact` — Daily hours (today highlighted), address and directions, WhatsApp booking form, optional FAQs, and direct contact
- `*` — Page not found with links to Home and Menu

## Local development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Replacing demo data

`src/data/cafe.ts` is currently filled with fictional demo data (`Alder`, Indiranagar, Bengaluru, `₹` prices, `.example` email/Instagram, placeholder phone/WhatsApp) so the full site can be previewed cleanly. Replace it with confirmed real details before launching:

- `name`, `headline`, `tagline`, `cityPlaceholder`, `address`
- `timeZone` (IANA string, activates live open/closed footer status and cafe-timezone highlighting)
- `mapsUrl` (Google Maps link)
- `phone`, `whatsappNumber` (with country code, activates `wa.me` launch on booking submit), `email`
- `hours` (24-hour `open`/`close` or `closed: true`, activates booking time validation)
- `menu` categories, items, descriptions, prices, and optional verified `dietNote`
- `about` story blocks, `people`, `special`, and optional `timeline` (real dates only)
- Optional `instagramUrl` / `instagramHandle` and `faqs` (real answers only)
- Swap the sample Unsplash photographs in `src/assets/images/` with real photos of the cafe

## Deployment

Includes `vercel.json` with SPA fallback rewrites for client-side routes on Vercel.
