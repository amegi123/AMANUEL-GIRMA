# Amanuel Girma Bekele — Software Engineering Portfolio

Personal software engineering portfolio, architecture showcase, and MDX technical journal for **Amanuel Girma Bekele** (*Full-Stack Software Engineer | Technical Lead | AI Solutions Builder*).

## Technology Stack

- **Framework:** Next.js (App Router, Server Components by default), React 19, TypeScript
- **Styling & Design System:** Tailwind CSS, shadcn/ui-aligned Radix primitives, CSS variables (`#09090B` dark-first & `#FAFAFA` light mode), Geist Sans & Geist Mono
- **Motion & Diagrams:** Framer Motion (`prefers-reduced-motion` compliant), interactive multi-tier architecture visualizations
- **Content & Journal:** Structured TypeScript portfolio datasets (`src/data/`) + MDX publishing engine (`src/content/journal/` with `gray-matter`, `next-mdx-remote`, and `prism-react-renderer`)
- **Forms & Security:** React Hook Form, Zod client + server schema validation, honeypot spam protection, sliding-window IP rate limiting, HTTP security headers

## Application Routes

- `/` — Split-layout Hero, Interactive System Topology Visual, Verified Resume Counters, Featured Projects, Enterprise & HALINK Systems, Experience & Stack Previews
- `/about` — *"Beyond Writing Code"* personal narrative, engineering philosophy, execution methodology, academic leadership, and certifications
- `/projects` — Searchable and category-filterable archive of 15 documented software systems + HALINK Enterprise portfolio
- `/projects/[slug]` — 16-section structured Engineering Case Study with interactive project-specific architecture diagrams
- `/experience` — Reverse-chronological career timeline across international remote (US) and Ethiopian leadership roles
- `/skills` — Interactive 5-tier Application Ecosystem Map + 7 categorized technology domains linked to real projects
- `/journal` & `/journal/[slug]` — MDX-powered Engineering Journal with category filtering and syntax-highlighted technical essays
- `/contact` & `/api/contact` — Validated inquiry experience with configurable Resend / Webhook / Server delivery
- `/resume` — Screen & print-optimized executive Curriculum Vitae with PDF print and Markdown export

## Configuration

Copy `.env.example` to `.env.local` and set your live contact links and optional email delivery credentials:

```bash
cp .env.example .env.local
```

Key variables:
- `NEXT_PUBLIC_SITE_URL` — Canonical URL (default: `https://halink.et/portfolio`)
- `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`
- `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_LINKEDIN_URL`
- `CONTACT_EMAIL_PROVIDER` (`resend` | `webhook` | `console`), `RESEND_API_KEY`, `CONTACT_WEBHOOK_URL`

## Publishing an Engineering Journal Article

1. Copy `src/content/journal/_template.mdx` to `src/content/journal/your-slug.mdx`.
2. Set `status: "published"` in the YAML frontmatter.
3. The article automatically appears on `/journal`, compiles at `/journal/your-slug` with `Article` JSON-LD schema, and registers in `/sitemap.xml`.

## Development & Verification

```bash
npm run dev        # Start local development server
npm run typecheck  # Run strict TypeScript compiler checks
npm run lint       # Run Next.js & TypeScript ESLint rules
npm run build      # Build optimized production bundle
```
