# Stackholic website

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui · Motion · Lucide · React Hook Form + Zod · MDX

## Getting started

```bash
cp .env.example .env.local   # then fill in values
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Where things live

| What | Where |
| --- | --- |
| Company info (phone, emails, address, socials) | `src/content/site.json` |
| Testimonials | `src/content/testimonials.json` |
| Industries (icon keys map to `src/lib/icons.ts`) | `src/content/industries.json` |
| Services, hero, stats, process, CTA copy | `src/content/services.ts`, `src/content/home.ts` |
| Navigation | `src/content/navigation.ts` |
| "Why Stackholic" long-form copy | `src/content/why-us.mdx` |
| Pages | `src/app/` (`/`, `/contact`, `/careers`) |
| Sections | `src/components/sections/` |
| Forms + Zod schemas | `src/components/forms/`, `src/lib/validations/` |
| Brand tokens (colours, fonts, shadows) | `src/app/globals.css` (`@theme`) |

## SEO

- Per-page metadata via `buildMetadata()` in `src/lib/seo.ts` (canonical, Open Graph, Twitter).
- JSON-LD (Organization, WebSite, ContactPage, BreadcrumbList) in `src/lib/structured-data.ts`.
- `sitemap.xml`, `robots.txt` and a generated 1200×630 Open Graph image come from `src/app/`.
- Bump `contentLastUpdated` in `site.json` when content changes (drives sitemap `lastmod`).
- Old URLs (`/index.html`, `/contact.html`, `/careers.html`) permanently redirect to the new routes.

## Analytics and Search Console

- **GA4:** set `NEXT_PUBLIC_GA_ID`. Page views are tracked automatically; form successes send `generate_lead` and `job_application` events.
- **Search Console:** set `GOOGLE_SITE_VERIFICATION` (HTML-tag method), then submit `https://www.stackholic.com/sitemap.xml`.

## Forms (EmailJS)

Both forms send through EmailJS using the `NEXT_PUBLIC_EMAILJS_*` variables. The careers form posts the real `<form>`, so the template needs attachments enabled for the resume (the free plan caps attachments at 50 KB). A hidden `to_email` field routes applications.
