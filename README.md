# Charan Teja — Software Engineer Portfolio (React + Vite)

**Live Site:** https://charan-teja-sampangi-portfolio.vercel.app

A modern, production-ready personal portfolio built with **React 19**, **Vite**, **TypeScript**, **React Router DOM**, **Tailwind CSS v4**, **Framer Motion**, and **React Hook Form + Zod**.

## Key Features

- **Pure React SPA (Vite)**: Fast HMR, lightweight production bundle, zero Next.js runtime overhead.
- **Dark & Light Theme**: Defaults to dark (`#080B12`) with crisp light theme (`#F8FAFC`) via a zero-flicker custom `ThemeProvider` context.
- **Interactive Architecture Visualization**: Hero event-driven system diagram with hover/focus node explanations and step-by-step request lifecycle simulation.
- **Featured Project Case Studies**: Client-side routes (`/projects/github-automation`, `/projects/document-qa`) with architecture flows, engineering decisions, trade-offs, and embedded simulations.
- **Engineering Playground**: Local browser-based simulations for the REST API request lifecycle, message queue retry/DLQ handling, and RAG retrieval pipeline.
- **Live Public GitHub Integration**: Client-side fetching from `api.github.com` for `CharanTej11` cached in `sessionStorage` for 30 minutes with rate-limit/error fallback.
- **Contact Form with Honest Fallback**: Zod validation, honeypot spam protection, Copy Email button, and optional `VITE_CONTACT_API_URL` endpoint support (falls back honestly to a pre-filled `mailto:` link when no endpoint is configured).
- **SEO & Accessibility**: Meta tags, Open Graph/Twitter tags, JSON-LD `Person` schema in `index.html`, `robots.txt`, skip link, keyboard navigation, and `prefers-reduced-motion` support.

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables (Optional)

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Description |
| --- | --- |
| `VITE_SITE_URL` | Canonical deployment URL |
| `VITE_SHOW_PHONE` | Set to `true` only if you want your phone number displayed publicly (default: `false`) |
| `VITE_CONTACT_API_URL` | Optional contact form endpoint (Formspree, Web3Forms, or your own serverless Resend API) |

### 3. Add Your Resume PDFs

Place your actual resume PDFs inside `public/resumes/`:

- `public/resumes/Charan_Teja_Java_Resume.pdf`
- `public/resumes/Charan_Teja_AI_Resume.pdf`

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

```bash
npm run dev        # Start Vite dev server
npm run typecheck  # TypeScript strict check
npm run lint       # ESLint
npm test           # Vitest unit & component tests
npm run build      # Production build to dist/
npm run preview    # Preview production build locally
```

## Updating Content

All personal information and portfolio content live in typed data modules under `src/data/`:

- `src/data/profile.ts` — Name, headline, bio, contact details, highlights, resume entries
- `src/data/experience.ts` — Work experience timeline entries
- `src/data/projects.ts` — Published and unpublished draft projects
- `src/data/skills.ts` — Skill categories and experience tiers (`Professional` / `Project` / `Foundational`)
- `src/data/education.ts` — Academic background
- `src/data/achievements.ts` — Competitive programming & awards

## Deploying (Vercel / Netlify / Cloudflare Pages)

1. Push to GitHub and import the repository.
2. Build command: `npm run build` · Output directory: `dist`.
3. Add SPA rewrite rule so direct visits to `/projects/:slug` serve `index.html` (on Vercel, add a `vercel.json` rewrite rule).
4. Add environment variables from `.env.example` if needed.
