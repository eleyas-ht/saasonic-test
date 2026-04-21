<p align="center">
<img src="src/assets/images/brand-logo.png" alt="Saasonic Logo" width="200" />
</p>
<h1 align="center">Saasonic - Astro Website Template</h1>
<p align="center">
  Astro website template for SaaS companies with data-driven page composition, multiple homepage variants, and smooth scroll animations.
</p>
<p align="center">
<a href="#features">Features</a> |
<a href="#pages">Pages</a> |
<a href="#getting-started">Getting Started</a> |
<a href="#customization">Customization</a> |
<a href="#project-structure">Project Structure</a> |
<a href="#license">License</a>
</p>

<p align="center">
<img src="src/assets/images/description-img.png" alt="Saasonic Preview" width="100%" />
</p>

---

## Features

- Astro 6 with Tailwind CSS 4 configured via `@tailwindcss/vite` — no `tailwind.config.*` required.
- Data-driven page composition — all content managed in `src/data/pages.ts` and `src/data/site.ts`.
- Self-hosted DM Sans font in TTF format via Astro's local font provider with preload.
- Scroll reveal animations via `IntersectionObserver` and float animations — zero external JS bundles.
- SEO metadata, Open Graph/Twitter cards, canonical URLs, and JSON-LD structured data in `BaseLayout.astro`.
- Sitemap auto-generated with `@astrojs/sitemap` and `robots.txt` included in `public/`.
- 28 reusable section components routed by `PageSections.astro` — add pages without writing Astro markup.
- Fully responsive design with mobile off-canvas navigation and keyboard accessibility.

---

## Pages

### Main

| Route | File |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/home-two` | `src/pages/home-two.astro` |
| `/about-us` | `src/pages/about-us.astro` |
| `/our-services` | `src/pages/our-services.astro` |
| `/our-features` | `src/pages/our-features.astro` |
| `/integrations` | `src/pages/integrations.astro` |
| `/pricing` | `src/pages/pricing.astro` |
| `/testimonials` | `src/pages/testimonials.astro` |
| `/our-team` | `src/pages/our-team.astro` |
| `/faq` | `src/pages/faq.astro` |
| `/contact-us` | `src/pages/contact-us.astro` |
| `/request-a-demo` | `src/pages/request-a-demo.astro` |

### Blog

| Route | File |
| --- | --- |
| `/blog` | `src/pages/blog.astro` |
| `/blog/[slug]` | `src/pages/blog/[slug].astro` |

### Detail

| Route | File |
| --- | --- |
| `/services/[slug]` | `src/pages/services/[slug].astro` |
| `/features/[slug]` | `src/pages/features/[slug].astro` |
| `/integrations/[slug]` | `src/pages/integrations/[slug].astro` |
| `/detail_services` | `src/pages/detail_services.astro` |
| `/detail_features` | `src/pages/detail_features.astro` |
| `/detail_integrations` | `src/pages/detail_integrations.astro` |
| `/detail_post` | `src/pages/detail_post.astro` |
| `/detail_author` | `src/pages/detail_author.astro` |
| `/detail_blog-categories` | `src/pages/detail_blog-categories.astro` |

### Authentication

| Route | File |
| --- | --- |
| `/user-authentication/sign-up` | `src/pages/user-authentication/sign-up.astro` |
| `/user-authentication/log-in` | `src/pages/user-authentication/log-in.astro` |
| `/user-authentication/forgot-password` | `src/pages/user-authentication/forgot-password.astro` |

### Template Info

| Route | File |
| --- | --- |
| `/template-info/style-guide` | `src/pages/template-info/style-guide.astro` |
| `/template-info/licenses` | `src/pages/template-info/licenses.astro` |
| `/template-info/changelog` | `src/pages/template-info/changelog.astro` |

### Legal

| Route | File |
| --- | --- |
| `/privacy-policy` | `src/pages/privacy-policy.astro` |
| `/terms-conditions` | `src/pages/terms-conditions.astro` |

### Utility

| Route | File |
| --- | --- |
| `/401` | `src/pages/401.astro` |
| `/404` | `src/pages/404.astro` |

---

## Getting Started

### Prerequisites

- Node.js >= 18.17.0
- npm, yarn, or pnpm

### Install

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

---

## Customization

### Site URL and SEO Defaults

- Copy `.env.example` to `.env` and set `PUBLIC_SITE_URL=https://your-domain.com`.
- Update the `siteMeta` object in `src/data/site.ts` — these fields drive JSON-LD structured data, OG tags, and Twitter cards:

```ts
export const siteMeta = {
  name: 'Your Company',           // og:site_name and JSON-LD name
  description: 'Your tagline.',   // fallback description
  siteUrl: '...',                 // auto-read from PUBLIC_SITE_URL env var
  logoUrl: '/favicon.png',        // path to your logo in /public
  twitterHandle: '@yourhandle'    // Twitter/X card attribution
};
```

> **Important:** Update `name`, `logoUrl`, and `twitterHandle` before deploying. `siteUrl` is set automatically from the `PUBLIC_SITE_URL` environment variable.

### Colors and Typography

- Theme tokens live in `src/styles/global.css` under `@theme inline` (`--color-primary`, `--color-secondary`, etc.).
- Font files live in `src/assets/fonts/` — swap the TTF files and update `astro.config.mjs` to match.

### Page Content Data

Edit the data files in `src/data/`:

- `src/data/pages.ts`
- `src/data/site.ts`
- `src/data/homeOne.ts`
- `src/data/blogData.ts`

### Images and Fonts

- Optimized images: `src/assets/images/`
- Font files: `src/assets/fonts/`
- Static assets: `public/`

---

## Project Structure

```
public/
  favicon.png
  robots.txt
src/
  assets/
    fonts/              # Self-hosted DM Sans font files (TTF)
    images/             # Optimized images (processed by Astro)
  components/
    common/             # Header, Footer, SectionIntro
    sections/           # 28 section components
    home-one/           # Home-one-specific components
    page/               # PageSections.astro (section router)
  data/                 # Content data files (TypeScript)
  layouts/
    BaseLayout.astro    # HTML shell, head, meta, JSON-LD
  lib/
    types.ts            # TypeScript types and PageSection union
    images.ts           # image() helper with eager glob
  pages/                # 33 page routes
  styles/
    global.css          # Tailwind 4 tokens, animations, font face
astro.config.mjs
package.json
tsconfig.json
```

---

## Tech Stack

| Dependency | Version | Purpose |
| --- | --- | --- |
| Astro | ^6.1.8 | Static site framework |
| Tailwind CSS | ^4.1.4 | Styling |
| @tailwindcss/vite | ^4.1.4 | Astro Tailwind integration |
| @astrojs/sitemap | ^3.7.2 | Sitemap generation |
| sharp | ^0.34.0 | Image optimization |
| prettier | ^3.8.3 | Code formatting |
| prettier-plugin-astro | ^0.14.1 | Astro Prettier support |
| typescript | ^5.8.0 | Type checking |

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the production site |
| `npm run preview` | Preview the production build |
| `npm run format` | Format all files with Prettier |
| `npm run astro` | Run Astro CLI commands |

---

## License

This project is released under a commercial license. See `LICENSE` for full terms. For support contact [support@hasthemes.com](mailto:support@hasthemes.com).
