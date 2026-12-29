# Suraj — Personal Portfolio (Next.js 14 App Router)

Senior-grade, strictly monochrome (pure black & white, zero accent colors) multi-page portfolio built with **Next.js 14 App Router**, **TypeScript (strict mode)**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Architecture Overview

```text
src/
├── app/                         # Next.js App Router (Server Components by default)
│   ├── layout.tsx               # Root layout, Inter font (next/font), persistent Navbar + Footer
│   ├── globals.css              # Tailwind directives & monochrome CSS variables
│   ├── page.tsx                 # Home (/) — Interactive hero, metrics, strategy explorer, featured proof
│   ├── work/
│   │   ├── page.tsx             # Work archive (/work) — Filterable case studies
│   │   └── [slug]/page.tsx      # Dynamic static-generated case study pages (/work/[slug])
│   ├── about/page.tsx           # About (/about) — Story, timeline, capabilities, portrait slot
│   ├── contact/page.tsx         # Contact (/contact) — Direct email, socials, interactive brief composer
│   └── not-found.tsx            # Monochrome 404 page
├── components/
│   ├── layout/                  # MorphingNavbar, PageTransition, Footer
│   ├── home/                    # HeroDotCanvas, HeroSection, MetricsBand, InteractiveAngleExplorer, FeaturedProofGrid
│   ├── work/                    # WorkArchiveClient
│   ├── contact/                 # ContactComposer
│   └── ui/                      # SectionHeader, ShowcaseSlotCard
├── data/                        # Content CMS layer — edit text, metrics & case studies here
│   ├── site.ts                  # Identity, email, socials, nav links, metrics, strategy pillars
│   ├── projects.ts              # Case studies & reserved showcase slots
│   └── about.ts                 # Bio, timeline, capabilities
├── hooks/
│   └── useScrollDirection.ts    # rAF-throttled scroll direction hook with hysteresis
└── types/
    └── portfolio.ts             # Strict TypeScript domain interfaces
```

## Quick Start

```bash
bun install
bun run dev
```

Open `http://localhost:3000`.

## Managing Your Content
- **Add new case studies or media links**: Edit `src/data/projects.ts`. Every new entry automatically gets its own static route at `/work/<slug>`.
- **Update socials, email, or metrics**: Edit `src/data/site.ts`.
- **Add your portrait**: Place `suraj.jpg` inside `public/` and render it in `src/app/about/page.tsx`.
