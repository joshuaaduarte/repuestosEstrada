# Agent Guide

## Project Snapshot

- This workspace contains a fresh Next.js App Router app intended to duplicate the look and feel of `https://repuestosestrada.com/`.
- The current implementation focuses on the homepage only.
- The app builds successfully with `npm run build`.

## Current File Layout

- `app/layout.js`: Root layout and metadata.
- `app/page.js`: Homepage structure and section content.
- `app/globals.css`: All current page styling.
- `public/logo.png`: Local copy of the site logo.
- `package.json`: Next.js scripts and dependencies.

## What Was Built

- Hero section with logo, navigation, headline, supporting copy, and CTAs.
- Services section with four visual cards.
- About section highlighting company experience.
- Testimonials section with three testimonials.
- Footer and large road banner image.

## Important Assumptions

- The user asked to duplicate what is seen on the main site, so the first pass recreates the homepage rather than the full WordPress site.
- Most non-logo images currently use remote URLs from the live site instead of local downloaded assets.
- Navigation links are currently section anchors within the homepage, not fully migrated internal routes.
- Text was normalized into simpler JSX content rather than preserving the exact WordPress markup.

## Lessons Learned

- The workspace started almost empty, so building from scratch was faster than trying to convert an existing app.
- Pulling the live homepage HTML first made it much easier to identify the real content blocks and avoid guessing.
- The live site is WordPress + Elementor, so a direct one-to-one code migration is not practical; rebuilding the layout in React/CSS is the cleanest approach.
- The homepage content is image-heavy, and visual fidelity will improve if key remote assets are copied into `public/`.
- Some text on the live site includes accent marks and exact punctuation; the current version uses simplified ASCII text in a few places for speed and consistency.

## Easiest Next Steps

- Run `npm run dev` to review the current homepage locally.
- Replace remote image URLs in `app/page.js` with local files in `public/` for stability and performance.
- Add separate routes for pages represented in the original nav:
  - Quienes somos
  - Productos
  - Contactanos
  - Sucursales
- Improve visual fidelity by matching spacing, typography, button styling, and mobile behavior more closely to the live site.
- Add `next/image` support and image optimization once assets are localized.

## Fast Guidance For Future Agents

- Start by reading `app/page.js` and `app/globals.css`.
- Treat the current implementation as a clean React recreation, not a WordPress export.
- Do not assume the rest of the website has been migrated; only the homepage is in place.
- If more pages are requested, use the live site as the source of truth for structure and content.
- If fidelity matters, fetch the exact live markup/assets first, then rebuild intentionally instead of copying Elementor structure directly.

## Verification

- Last verified build command: `npm run build`
- Result: success on April 8, 2026 in this workspace
