# React TypeScript Coding Standards

Applies to: `src/**/*.tsx`, `src/**/*.ts`, `src/**/*.jsx`, `src/**/*.js`

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v3 · React Router v7 · Axios · Vitest · Storybook

## 1. Type Safety

- Always type props, state, and function parameters/returns
- Prefer `interface` for object shapes; use `type` for unions/intersections
- Avoid `any` — use `unknown` or proper generics instead

## 2. Component Design

- Use functional components and React hooks exclusively
- Keep components small and focused; extract logic into custom hooks or utilities
- Use memoization (`React.memo`, `useMemo`, `useCallback`) to optimize performance
- Build and document new shared components in Storybook (`npm run storybook`)

## 3. State Management

- Prefer local state for UI logic; use context for global/shared state
- Avoid prop drilling — use context or composition instead

## 4. Styling — Tailwind CSS v3

- **Use Tailwind utility classes** for all component styling — do NOT use SCSS modules or CSS-in-JS
- Global Tailwind directives live in `src/index.css` (`@tailwind base/components/utilities`)
- Extend the theme via `tailwind.config.js` — do not hardcode colour values inline
- **Project design tokens** (already configured in `tailwind.config.js`):
  - Colours: `primary` (`#007bff`), `primary-hover` (`#0056b3`), `secondary` (`#6c757d`), `secondary-hover` (`#495057`)
  - Fonts: `font-sans` → Inter, `font-mono` → JetBrains Mono
- **Light / Dark theming** is driven by the `data-theme` attribute on `<html>` or `<body>`:
  ```html
  <html data-theme="dark">
    <!-- or "light" -->
  </html>
  ```
  Use CSS custom properties (`--background-color`, `--text-color`, `--primary-color`, `--secondary-color`) for theme-aware values; never hardcode theme colours

## 5. Path Aliases

Always use project aliases instead of relative `../` chains:

| Alias     | Resolves to       |
| --------- | ----------------- |
| `@`       | `src/`            |
| `@shared` | `src/app/shared/` |
| `@api`    | `src/app/api/`    |

```ts
// ✅ correct
import { Button } from '@shared/components/button'
import { apiClient } from '@api/client'

// ❌ avoid
import { Button } from '../../shared/components/button'
```

## 6. File & Folder Structure

- Add small, reusable shared components in `src/app/shared/components/`
- Organize feature-specific components by domain in `src/app/features/`
- Co-locate tests (`__tests__/`) with their components

## 7. Testing

- Use **Vitest** as the test runner (`npm test`)
- Use **React Testing Library** for rendering and user interaction
- Mock API calls and external dependencies in tests
- Target ≥ 80% coverage

## 8. Code Quality

- **ESLint + Prettier** enforce style — run `npm run lint:fix` and `npm run format` before committing
- **Husky + lint-staged** pre-commit hooks run automatically; do not skip them (`--no-verify`)
- Prefer named exports over default exports
- Document complex logic with comments and JSDoc

## 9. API & Async Logic

- Centralize all HTTP logic in `src/app/api/` (Axios instance + interceptors)
- Use `async/await` and handle errors gracefully
- Type all API responses and error objects

## 10. Accessibility & UX

- Use semantic HTML and ARIA attributes
- Ensure keyboard navigation and screen reader support
