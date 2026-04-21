# Changelog

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [1.0.0] — 2025-04-21

### Added
- Initial release of Saasonic — AstroJS SaaS Marketing Theme
- 33 fully data-driven pages (no logic in page files)
- 28 reusable section components in `src/components/sections/`
- `PageSection` discriminated union type with all section variants
- `PageSections.astro` router — maps section types to components
- All page content managed via `src/data/pages.ts` and `src/data/site.ts`
- Home One — dark hero variant with animated floating UI elements
- Home Two — light two-column hero variant
- About Us, Our Services, Our Features, Integrations, Pricing, FAQ, Testimonials, Contact Us, Our Team pages
- Blog listing, Blog single, Author page, Category page
- Service detail, Feature detail, Integration detail pages
- Request a Demo, Sign Up, Log In, Forgot Password pages
- 401, 404 error pages
- Style Guide, Licenses, Changelog template info pages
- Tailwind CSS 4 via `@tailwindcss/vite` — no `tailwind.config.*` required
- Theme tokens in `src/styles/global.css` (`--color-primary`, `--color-secondary`, etc.)
- `container-main` custom utility — 960px (tablet) / 1170px (desktop) with 15px side padding
- DM Sans font via Astro local font provider (4 weights: 400, 500, 600, 700)
- All images managed via `image()` helper with eager glob and build-time error on missing files
- `<Image>` component from `astro:assets` used for all content images
- Smart sticky header — slides off on scroll-down, restores on scroll-up
- Reveal animations via `IntersectionObserver` (zero scroll listeners)
- Accordion, slider, pricing toggle, float animation — all via inline `<script>` in BaseLayout
- Open Graph + Twitter Card metadata in `BaseLayout.astro`
- Canonical URL auto-generated from `Astro.site` + current pathname
- Organisation JSON-LD structured data in every page `<head>`
- `<meta name="theme-color">` — dark on transparent-header pages, white on light pages
- `public/robots.txt` with sitemap reference
- `.env.example` — documents `PUBLIC_SITE_URL` env variable for domain configuration
- `LICENSE` — standard and extended license terms
- `README.md` — full setup, customisation, and deployment guide
