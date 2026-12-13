# DEV.CSL Portfolio — Project Memory

> **Agent Note:** Read this document first to understand the architecture, design tokens, and conventions of the project before making modifications. Update this document when major structural or architectural changes occur.

## 1. Project Overview
Personal developer portfolio and case-study showcase for **Omar Faruk (`devcsl.tech`)**. Built with a clean, fast editorial UI, bilingual support (English & Bengali), light/dark/system themes, and static project case studies.

## 2. Tech Stack
- **Framework:** Next.js 15.5.x (App Router)
- **Library:** React 19
- **Language:** TypeScript (strict mode)
- **Styling & Motion:** Tailwind CSS v4 (`@theme` tokens in `app/globals.css`), `motion` (Framer Motion v12)
- **Fonts:** `Inter`, `JetBrains Mono`, `Noto Sans Bengali` via `next/font/google`
- **Icons:** `lucide-react`
- **Themes:** Custom `ThemeProvider` (`src/components/ThemeProvider.tsx`, storageKey `devcsl-theme`)
- **Forms & Bot Protection:** Nodemailer (`app/api/contact/route.ts`) + Cloudflare Turnstile (`src/components/Turnstile.tsx`)
- **Deployment:** Vercel (standard Next.js serverless + static/SSG output)

## 3. Directory Structure
```text
cslomarfaruk/
├── app/
│   ├── api/contact/route.ts       # Rate-limited, Turnstile-verified contact endpoint
│   ├── projects/
│   │   ├── page.tsx               # Projects archive (Server Component + metadata)
│   │   └── [slug]/page.tsx        # Static-generated case studies (generateStaticParams)
│   ├── globals.css                # Tailwind v4 theme variables & design system classes
│   ├── performance.css            # Reduced-motion, text rendering, GPU helpers
│   ├── layout.tsx                 # Root layout, Google fonts, metadata, providers
│   ├── page.tsx                   # Homepage + JSON-LD structured data
│   ├── manifest.ts                # Serves /manifest.webmanifest
│   ├── robots.ts                  # Serves /robots.txt
│   └── sitemap.ts                 # Dynamic /sitemap.xml including all project pages
├── content/
│   ├── en.json                    # English copy
│   └── bn.json                    # Bengali copy
├── lib/
│   ├── i18n.tsx                   # LanguageProvider & useLanguage hook
│   └── seo.ts                     # JSON-LD schema generator
├── public/                        # Project screenshots, CV PDF, thesis/paper PDFs, icons
└── src/
    ├── components/
    │   ├── layout/                # Navbar, FloatingWhatsApp, PageTransition
    │   ├── projects/              # ProjectsListView, ProjectCaseStudyView
    │   ├── sections/              # Hero, Services, Mentorship, Projects, Education, Contact, Footer
    │   ├── ThemeProvider.tsx      # Dark / Light / System theme context
    │   ├── ThemeToggle.tsx        # Theme switcher dropdown
    │   └── Turnstile.tsx          # Cloudflare Turnstile widget wrapper
    └── lib/
        ├── projects-data.ts       # Project metadata, features, and screenshot galleries
        └── utils.ts               # cn() Tailwind class merge helper
```

## 4. UI & Design System Guidelines
- **Fonts:** `Inter` (`--font-inter`), `Noto Sans Bengali` (`--font-noto-bengali`), `JetBrains Mono` (`--font-jetbrains-mono`).
- **Colors:** Defined via CSS variables in `app/globals.css`:
  - Light mode: `#fcfcfd` background (`--theme-brand`), `#0f766e` teal accent (`--theme-accent`).
  - Dark mode: `#09090b` background (`--theme-brand`), `#14b8a6` teal accent (`--theme-accent`).
- **Reusable Classes (`app/globals.css`):** `.editorial-card`, `.pill-badge`, `.pill-badge-neutral`, `.btn-primary`, `.btn-secondary`, `.glass-nav`.

## 5. Development & Deployment Conventions
- **Copy & Tone:** Keep UI text and project descriptions concise, direct, and free of jargon (KISS). Update both `content/en.json` and `content/bn.json` together.
- **Security:** `app/api/contact/route.ts` fails closed in production if `TURNSTILE_SECRET_KEY` or `SMTP_*` env vars are missing, escapes HTML in email payloads, and enforces per-instance IP rate limiting.
- **Verification:** Run `npx tsc --noEmit` and `npm run build` before committing or deploying.
- **Environment Variables (Vercel):** `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_EMAIL`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`.
