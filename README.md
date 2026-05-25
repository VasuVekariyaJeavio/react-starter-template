# React Starter Template

A production-ready React starter template built with **Vite**, **TypeScript**, and **Tailwind CSS v3**.

## Tech Stack

| Tool                                                                                                  | Purpose                 |
| ----------------------------------------------------------------------------------------------------- | ----------------------- |
| [React 19](https://react.dev)                                                                         | UI library              |
| [TypeScript](https://www.typescriptlang.org)                                                          | Type safety             |
| [Vite](https://vite.dev)                                                                              | Build tool & dev server |
| [Tailwind CSS v3](https://tailwindcss.com)                                                            | Utility-first styling   |
| [React Router v7](https://reactrouter.com)                                                            | Client-side routing     |
| [Axios](https://axios-http.com)                                                                       | HTTP client             |
| [Vitest](https://vitest.dev)                                                                          | Unit testing            |
| [Storybook](https://storybook.js.org)                                                                 | Component development   |
| [ESLint](https://eslint.org) + [Prettier](https://prettier.io)                                        | Linting & formatting    |
| [Husky](https://typicode.github.io/husky) + [lint-staged](https://github.com/lint-staged/lint-staged) | Pre-commit hooks        |

## Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Available Scripts

| Script                    | Description                          |
| ------------------------- | ------------------------------------ |
| `npm run dev`             | Start dev server with HMR            |
| `npm run build`           | Type-check and build for production  |
| `npm run preview`         | Preview the production build locally |
| `npm run lint`            | Run ESLint                           |
| `npm run lint:fix`        | Run ESLint with auto-fix             |
| `npm run format`          | Format all files with Prettier       |
| `npm test`                | Run unit tests with Vitest           |
| `npm run storybook`       | Launch Storybook on port 6006        |
| `npm run build-storybook` | Build static Storybook               |

## Styling with Tailwind CSS v3

Global styles and CSS custom properties live in `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

The Tailwind config (`tailwind.config.js`) extends the default theme with project-specific colors and fonts:

```js
theme: {
  extend: {
    colors: {
      primary: { DEFAULT: '#007bff', hover: '#0056b3' },
      secondary: { DEFAULT: '#6c757d', hover: '#495057' },
    },
    fontFamily: {
      sans: ['Inter', 'system-ui', ...],
      mono: ['"JetBrains Mono"', 'monospace'],
    },
  },
},
```

### Light / Dark Theme

Themes are driven by the `data-theme` attribute on any ancestor element. Set it on `<html>` or `<body>`:

```html
<html data-theme="dark">
  ...
</html>
```

Available values: `light` | `dark`. CSS custom properties (`--background-color`, `--text-color`, `--primary-color`, `--secondary-color`) update automatically.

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
        ├── components/
        │   └── button/        # Reusable Button component
        ├── constants/
        ├── hooks/
        └── types/
tailwind.config.js             # Tailwind v3 configuration
postcss.config.js              # PostCSS configuration
```

## Path Aliases

| Alias     | Resolves to       |
| --------- | ----------------- |
| `@`       | `src/`            |
| `@shared` | `src/app/shared/` |
| `@api`    | `src/app/api/`    |

## Expanding the ESLint Configuration

For production applications, enable type-aware lint rules in `eslint.config.js`:

```js
export default defineConfig([
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      tseslint.configs.recommendedTypeChecked,
      // or: tseslint.configs.strictTypeChecked
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
])
```

You can also add [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for stricter React-specific rules.
