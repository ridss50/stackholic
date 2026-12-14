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
| Company info (phone, emails, address, socials, legal date) | `src/content/site.json` |
| Testimonials, home FAQs, industries, tech stack | `src/content/*.json` |
| Service pages (copy, deliverables, FAQs, tech) | `src/content/services.ts` |
| Hire-developer roles, engagement models, hiring FAQs | `src/content/hire.ts` |
| Partnership programs | `src/content/partnerships.ts` |
| Case studies / portfolio | `src/content/case-studies/` (`index.ts` + one `.mdx` per project) |
| Blog posts | `src/content/blog/` (`index.ts` + one `.mdx` per post) |
| About, Why Us, Privacy Policy, Terms | `src/content/about.mdx`, `why-us.mdx`, `legal/*.mdx` |
| Mega menu & footer links | `src/content/navigation.ts` (built from the content above) |
| Pages | `src/app/` |

### Adding a case study or blog post

1. Write the body in a new `.mdx` file in `src/content/case-studies/` or `src/content/blog/`.
2. Import it in that folder's `index.ts` and add an entry with its metadata.
3. Set `sample: false`. Sample entries show a "Sample" label, are `noindex`, and are left out of the sitemap — **replace or delete the three samples of each before launch.**

New service, hire-role and partnership entries get a page, a menu link and a sitemap entry automatically.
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

- **GA4:** set `NEXT_PUBLIC_GA_ID`. Page views are tracked automatically. Custom events: `generate_lead` and `job_application` (form successes), `contact_click` (phone / email / WhatsApp), `cta_click` (quote buttons), plus Core Web Vitals (`LCP`, `INP`, `CLS`, `FCP`, `TTFB`). Confirm them in GA4 → Admin → DebugView.
- **Search Console:** set `GOOGLE_SITE_VERIFICATION` (HTML-tag method), then submit `https://www.stackholic.com/sitemap.xml`.

## Forms (EmailJS)

Both forms send through EmailJS using the `NEXT_PUBLIC_EMAILJS_*` variables. The careers form posts the real `<form>`, so the template needs attachments enabled for the resume (the free plan caps attachments at 50 KB). A hidden `to_email` field routes applications.
