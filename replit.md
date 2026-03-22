# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── portfolio/          # Shashank Daksh portfolio site (React + Vite)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Portfolio Site (artifacts/portfolio)

Advanced portfolio website for Shashank Daksh with:
- **Space theme** with dark background, NASA images, nebula animations
- **Launch sequence** — rocket + UFO animation on first visit (5-second countdown → launch → warp speed)
- **Star field** canvas with twinkling stars and shooting stars
- **Sections**: Hero, About, Skills, Projects, Experience, Contact
- **Admin panel** — click the navbar logo 5 times to open; allows editing all content (stored in localStorage)
- **Skills**: C, Cybersecurity, Python, Java, JavaScript, React, Node.js, etc.
- **Contact**: shashankk_daksh@protonmail.com, GitHub: Shak-Corp, Instagram: willgags
- **Animations**: Framer Motion throughout, custom cursor, floating particles, parallax
- **GitHub Pages ready**: Static build, no server required

### Key files
- `src/data/portfolio.ts` — all portfolio content + localStorage persistence
- `src/pages/Home.tsx` — main page orchestrator
- `src/components/LaunchSequence.tsx` — rocket/UFO launch animation
- `src/components/StarField.tsx` — canvas star field
- `src/components/AdminPanel.tsx` — content management panel
- `src/components/CustomCursor.tsx` — custom space-themed cursor

### Admin Access
Click the navbar logo/brand 5 times to open the admin panel. All changes are saved to localStorage and persist across visits.

### GitHub Pages Deployment
Build with `pnpm --filter @workspace/portfolio run build`, then push `dist/public/` to your GitHub Pages repository. Set `base` in `vite.config.ts` to match your repo name if needed.

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.
