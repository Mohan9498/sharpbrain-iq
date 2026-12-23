# SharpBrain IQ — Frontend

React + TypeScript + Tailwind CSS v4 + Framer Motion + React Router DOM application for **SharpBrain IQ**.

## Folder Structure

```text
sharpbrain-iq/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── dist/                         # Production build output (generated via npm run build)
└── src/
    ├── main.tsx                  # Entry point
    ├── App.tsx                   # Route definitions
    ├── vite-env.d.ts
    ├── assets/
    │   └── images/               # Logo, founder portrait SVG, and editorial illustrations
    ├── styles/
    │   └── index.css             # Tailwind v4 theme tokens & global styles
    ├── components/
    │   ├── common/               # Reusable UI primitives (BrandMark, ProgramIcon, Reveal)
    │   ├── layout/               # Page shells & route guards (PublicLayout, RequireAdmin)
    │   └── showcase/             # Interactive learning previews (Activities, InteractiveShowcase)
    ├── pages/
    │   ├── public/               # Public website pages (Home, About, Programs, Contact, Get Started, Legal)
    │   └── admin/                # Protected Admin CMS pages (Overview, Programs, Showcase, Content, etc.)
    ├── context/                  # React context providers (AuthContext, CmsContext)
    ├── data/                     # Default seed data for CMS store
    ├── types/                    # Shared TypeScript interfaces
    └── utils/                    # Auth hashing & session helpers
```

## Scripts

```bash
npm install      # Install dependencies
npm run dev      # Start local dev server
npm run build    # Type-check and build production dist/
npm run preview  # Serve built dist/ locally
```
