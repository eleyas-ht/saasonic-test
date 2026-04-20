# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Session handoffs

Before closing each session, write a lean handoff file to `blueprint/sessions/YYYY-MM-DD.md`. Include: what changed and why, files touched, any decisions made, and open next steps. Keep it to bullet points — no prose padding.

## Commands

```bash
npm run dev        # start dev server
npm run build      # production build
npm run preview    # preview production build
```

No test runner is configured in this project.

## Architecture

### Data-driven page composition

Every page is defined in `src/data/pages.ts` as a `PageData` object with a `sections` array. Each section is a discriminated union (`PageSection` in `src/lib/types.ts`) with a `type` field. `src/components/page/PageSections.astro` reads that array and renders the matching section component for each entry. To add or change page content, edit `pages.ts` — not the page files themselves.

Pages in `src/pages/*.astro` are thin wrappers: they look up their entry in `pages.ts` by slug and pass it to `PageSections`. Shared site-wide data (nav, footer links, socials, services, features, pricing plans, FAQs, testimonials) lives in `src/data/site.ts`. Home-one-specific data is split into `src/data/homeOne.ts`.

### Section components

All section components live in `src/components/sections/`. To add a new section type:
1. Create the component in `src/components/sections/`
2. Add the type variant to `PageSection` in `src/lib/types.ts`
3. Add the render branch in `src/components/page/PageSections.astro`
4. Use it in `pages.ts`

### Styling

- Tailwind CSS 4 via `@tailwindcss/vite` — no `tailwind.config.*` file
- Theme tokens are defined in `src/styles/global.css` under `@theme inline`:
  - `--color-primary`: `#ff7659` (orange-red)
  - `--color-secondary`: `#020315` (near-black)
  - `--color-paragraph`: `#384250`
  - `--color-surface`: `#fffdf6` (warm off-white)
- Custom utility: `container-main` (960px tablet, 1170px at ≥1280px, 15px side padding below that)
- **1280px rule**: styles from the Webflow source that target `@media(min-width:1280px)` must be applied as base Tailwind classes, never wrapped in `xl:` prefix

### Images

All images are in `src/assets/images/`. Import via the `image()` helper from `src/lib/images.ts`, which does an eager glob of that directory and throws if a file is missing. Never import images with relative paths directly.

### Highlighted title words

To render a keyword in the green rounded-badge style (used in breadcrumb heroes and the about-hero), use this inline span inside the title string in `pages.ts`:

```html
<span class="bg-[#029c78] text-white rounded-2xl px-3 inline-block">word</span>
```

### BaseLayout runtime behaviour

`src/layouts/BaseLayout.astro` ships inline `<script>` that handles all client-side behaviour — no external JS bundles:
- **Scroll-hide header**: slides the header off-screen on scroll-down, restores on scroll-up (`data-sticky-header`)
- **Reveal animations**: `data-reveal` elements animate in via `IntersectionObserver` (removes `translate-y-6 opacity-0 scale-[0.98]` classes)
- **Accordions**: toggled by `data-accordion-toggle` / `aria-expanded`
- **Sliders**: `data-slider` / `data-slide` / `data-prev` / `data-next`
- **Pricing toggle**: `data-pricing-section` / `data-pricing-switch` / `data-pricing-pane`
- **Float animation**: `data-float` with optional `data-distance` and `data-duration` attributes
