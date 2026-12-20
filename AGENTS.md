# AGENTS.md — projectEVE-admin

Guidance for AI coding agents working in `projectEVE-admin/` (internal administration dashboard).

## Tech Stack

- **Core:** React 19, Vite 8 (SWC), TypeScript 5.9
- **UI & Charts:** MUI v7 (`@mui/material`, `@mui/icons-material`), MUI X Data Grid 8 (`@mui/x-data-grid`), Recharts 3, Emotion, Notistack
- **State & Data:** TanStack React Query 5, Zustand 5, Axios
- **Routing & i18n:** React Router 7, i18next / `react-i18next` (`pt-BR` only)

## Commands

```bash
npm run dev                # Start Vite dev server
npm run build              # TypeScript check (tsc) + Vite production build
npm run start              # Preview production build
npm run lint               # ESLint check (--max-warnings 0)
```

## Directory Structure (`src/`)

```text
src/
├── pages/           # Route pages (dashboard, sign-in, page-not-found, users/, base-envelopes/)
├── sections/        # Feature views/forms/tables (auth, dashboard, users, base-envelopes)
├── layouts/         # Admin shell and auth layouts
├── shared/          # Cross-feature reusable ui/ (Atomic Design: atoms, molecules, organisms)
├── hooks/           # React Query hooks (queries/mutations)
├── api/             # Axios client and admin API service functions
├── store/           # Zustand stores (auth/session state)
├── routes/          # React Router configuration and admin route guards
├── locales/         # i18n translations (pt-BR)
├── theme/           # MUI theme configuration
└── types/           # TypeScript interfaces and DTO types
```

## Conventions & Rules

- **Admin scope:** Communicates with `projectEVE-backend`'s `admin` and `base-envelope` modules via `VITE_API_URL`.
- **Imports:** Use the `src/` path alias (`tsconfig.json` has `"strict": true`).
- **Tables & Charts:** Prefer `@mui/x-data-grid` for tabular admin views and `recharts` for dashboard metrics.
- **Styling & Notifications:** Use MUI `sx` prop, theme tokens, and `notistack` (`useSnackbar()`).
- **Translations:** Keep `src/locales/pt-BR/translation.json` updated for all UI copy (admin uses `pt-BR` only).
- **Atomic Design:** Place shared UI primitives in `src/shared/ui/` organized into `atoms/`, `molecules/`, and `organisms/`, exported via barrel `index.ts` files.
- **Verification:** Run `npm run build` and `npm run lint` (zero warnings allowed) after changes.
