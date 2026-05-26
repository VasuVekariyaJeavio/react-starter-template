# Project Overview

## Summary

A production-ready React starter template built with **Vite**, **TypeScript**, and **Tailwind CSS v3**. Structured for scalable feature development with shared components, hooks, and utility functions.

## Tech Stack

| Tool                  | Version | Purpose                      |
| --------------------- | ------- | ---------------------------- |
| React                 | 19      | UI library                   |
| TypeScript            | latest  | Type safety                  |
| Vite                  | latest  | Build tool & dev server      |
| Tailwind CSS          | v3      | Utility-first styling        |
| React Router          | v7      | Client-side routing          |
| Axios                 | latest  | HTTP client                  |
| Vitest                | latest  | Unit testing                 |
| React Testing Library | latest  | Component testing            |
| Storybook             | latest  | Component development & docs |
| ESLint + Prettier     | latest  | Linting & formatting         |
| Husky + lint-staged   | latest  | Pre-commit hooks             |

## Project Structure

```
src/
├── index.css                  # Global styles (Tailwind directives + CSS variables)
├── main.tsx                   # App entry point
└── app/
    ├── api/                   # Axios instance + interceptors
    ├── features/
    │   ├── dashboard/         # Dashboard feature
    │   └── settings/          # Settings feature
    ├── router/
    │   ├── app-layout/        # Root layout (sidebar + outlet)
    │   ├── sidebar/           # Navigation sidebar
    │   └── routes.tsx         # Route definitions
    └── shared/
        ├── components/        # Reusable UI components (e.g. button/)
        ├── constants/
        ├── hooks/
        └── types/
tailwind.config.js             # Tailwind v3 theme extensions
postcss.config.js              # PostCSS configuration
```

## Path Aliases

| Alias     | Resolves to       |
| --------- | ----------------- |
| `@`       | `src/`            |
| `@shared` | `src/app/shared/` |
| `@api`    | `src/app/api/`    |

## Key Entry Points

- App entry: `src/main.tsx`
- Global styles & Tailwind directives: `src/index.css`
- Route definitions: `src/app/router/routes.tsx`

## Styling Approach

- **Tailwind CSS v3** utility classes — no SCSS modules
- Theme tokens (colours, fonts) extended in `tailwind.config.js`
- Light/dark theme via `data-theme="light|dark"` on `<html>` using CSS custom properties

## Available Scripts

| Script              | Description                              |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Start dev server (http://localhost:5173) |
| `npm run build`     | Type-check + production build            |
| `npm run lint:fix`  | ESLint with auto-fix                     |
| `npm run format`    | Prettier format all files                |
| `npm test`          | Run unit tests with Vitest               |
| `npm run storybook` | Launch Storybook on port 6006            |

## Testing

- Tests live in `__tests__/` folders co-located with components
- Runner: Vitest · Interaction layer: React Testing Library
- Target: ≥ 80% coverage

## Prerequisites

- Node.js ≥ 18
- npm ≥ 9

Update this file as the project evolves.
