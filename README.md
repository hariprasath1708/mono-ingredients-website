# Mono Ingredients Private Limited — Corporate Website

Premium Next.js website for Mono Ingredients: global ingredient sourcing, import and distribution for pharmaceutical, food and nutraceutical industries.

## Pages

- `/` — Home
- `/about` — About Us
- `/products` — Our Products (search + category filters)
- `/careers` — Careers (application form)
- `/contact` — Contact / ingredient enquiry

Deleted/removed from navigation and sitemap: Industries, Principals & Partners, Quality (standalone pages).

## Tech stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4
- Framer Motion
- GSAP + ScrollTrigger (sourcing process)
- Lucide React
- Nodemailer (SMTP) for form delivery

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Environment variables

Copy `.env.example` to `.env.local` and configure SMTP:

```bash
cp .env.example .env.local
```

Required for successful form delivery:

- `SMTP_HOST`
- `SMTP_PORT` (usually `587` or `465`)
- `SMTP_USER`
- `SMTP_PASS`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`

If SMTP is not configured, contact and careers forms still validate on the client and server, but they return a clear error — never a fake success message. Users are directed to email `info@monoingredients.com`.

Optional:

- `NEXT_PUBLIC_SITE_URL` — used conceptually for production URL; sitemap/metadata currently read from `src/data/company.ts`.

## Updating company contact details

Edit `src/data/company.ts` (email, phone, address, vision, mission). Header, footer, contact page and structured data all consume this file.

## Product catalogue data

Edit `src/data/products.ts`. Do not invent grades, certifications or stock claims. The catalogue note is shown on the products page:

> Product availability, grade and specifications are confirmed based on individual requirements.

## Replacing assets

| Asset | Path |
| --- | --- |
| Logo | `public/logo/mono-ingredients-logo.png` |
| Hero image | `public/images/hero-ingredient-visual.webp` (static poster / reduced-motion fallback) |
| Cinematic hero video | `public/videos/hero-ingredient-cinematic.webm` + `.mp4` |
| Cinematic engine | `src/components/cinematic/CinematicIngredientHero.tsx` + `particleEngine.ts` |
| Category visuals | `public/images/categories/*.jpg` |
| Industry visuals | `public/images/industries/*.jpg` |

For cinematic powder motion in production, place an optimized WebM under `public/videos/` and wire it into `HeroSection` if desired. Current hero uses the supplied editorial image plus CSS particle / leaf overlays (respects `prefers-reduced-motion`).

## Deployment

1. Push the repository to your Git host.
2. Deploy on Vercel, Netlify, or any Node host that supports Next.js.
3. Set the SMTP environment variables in the host dashboard.
4. Confirm `src/data/company.ts` URL matches the live domain.
5. Run a production build and smoke-test all five routes plus both forms.

## Architecture

```text
src/
  app/                 # routes, API, SEO
  components/
    layout/            # Header, Footer
    home/              # homepage sections
    about|products|careers|contact/
    animations/        # Reveal, Stagger, PowderField
    ui/                # Button, PageHero, SectionHeading
  data/                # company, navigation, products
  lib/                 # email, validation, utils
  hooks/
  types/
public/
  logo/ images/ videos/ animations/
```

## Verification checklist

- [x] Five pages implemented
- [x] Navigation + footer without deleted pages
- [x] Product search and category filters
- [x] Contact and careers validation + SMTP-backed delivery
- [x] Cinematic motion system with reduced-motion support
- [x] SEO metadata, sitemap, robots, organisation JSON-LD
- [x] Responsive layouts
