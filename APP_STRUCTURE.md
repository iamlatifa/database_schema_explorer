# App Structure

## Project Overview
Database Schema Explorer - A React/TypeScript app for browsing and searching database modules and tables with Supabase integration.

## Current Directory Structure

```
project/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── SearchBar.tsx
│   │   ├── Statistics.tsx
│   │   ├── ModuleCard.tsx
│   │   └── TableCard.tsx
│   ├── data/
│   │   └── databaseSchema.ts
│   ├── types/
│   │   └── database.ts
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
└── README.md
```

## Recommended Enhanced Structure

```
project/
├── public/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Layout.tsx
│   │   ├── database/
│   │   │   ├── ModuleCard.tsx
│   │   │   ├── TableCard.tsx
│   │   │   └── ColumnList.tsx
│   │   ├── search/
│   │   │   ├── SearchBar.tsx
│   │   │   └── SearchFilters.tsx
│   │   └── stats/
│   │       └── Statistics.tsx
│   ├── data/
│   │   └── databaseSchema.ts
│   ├── types/
│   │   ├── database.ts
│   │   └── api.ts
│   ├── hooks/
│   │   ├── useSearch.ts
│   │   └── useDatabase.ts
│   ├── services/
│   │   ├── supabaseClient.ts
│   │   └── databaseService.ts
│   ├── utils/
│   │   ├── filters.ts
│   │   ├── formatters.ts
│   │   └── constants.ts
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── [config files...]
```

## Directory Purpose

| Directory | Purpose |
|-----------|---------|
| `components/` | React components organized by feature |
| `components/common/` | Shared layout & UI components |
| `components/database/` | Database-related components |
| `components/search/` | Search functionality components |
| `components/stats/` | Statistics & analytics components |
| `data/` | Static data, seed data, constants |
| `types/` | TypeScript type definitions |
| `hooks/` | Custom React hooks |
| `services/` | API calls, Supabase client, business logic |
| `utils/` | Helper functions, formatters, utilities |

## Key Files

- **App.tsx** - Main app component with routing & state
- **main.tsx** - React DOM entry point
- **databaseSchema.ts** - Database module definitions
- **database.ts** - TypeScript interfaces/types
- **supabaseClient.ts** - Supabase initialization
- **useSearch.ts** - Search/filter logic hook
- **useDatabase.ts** - Database data fetching hook

## Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Supabase** - Backend/Database
- **Lucide React** - Icons
- **ESLint** - Code linting

## Getting Started

```bash
npm install
npm run dev      # Start development server
npm run build    # Production build
npm run lint     # Run ESLint
npm run typecheck # TypeScript check
```
