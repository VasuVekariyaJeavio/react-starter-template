# Testing Guide

## Overview

This project uses **Vitest** as the test runner with **React Testing Library** for component and hook testing. Tests are written in TypeScript and co-located with the source files they test.

---

## Tech Stack

| Tool                      | Version | Role                         |
| ------------------------- | ------- | ---------------------------- |
| Vitest                    | ^4.0.16 | Test runner & coverage       |
| @testing-library/react    | ^16.3.1 | Component & hook rendering   |
| @testing-library/jest-dom | ^6.9.1  | DOM assertion matchers       |
| @vitest/coverage-v8       | ^4.0.16 | Code coverage via V8         |
| jsdom                     | ^27.4.0 | Browser-like DOM environment |
| Playwright                | ^1.57.0 | E2E browser testing          |

---

## Running Tests

```bash
# Watch mode (development)
npm test

# Single run (CI)
npm run test:run

# With coverage report
npm run test:coverage
```

Coverage reports are written to `coverage/` in three formats: **text** (terminal), **lcov** (CI tools), and **html** (browser).

---

## Configuration

Vitest is configured inside `vite.config.ts` (no separate config file):

```ts
// vite.config.ts
test: {
  globals: true,             // describe/it/expect available without imports
  environment: 'jsdom',      // browser-like DOM for React components
  setupFiles: './src/setup-tests.ts',
  css: true,                 // process CSS imports in tests
  coverage: {
    provider: 'v8',
    reporter: ['text', 'lcov', 'html'],
    include: ['src/**/*.{ts,tsx}'],
    thresholds: { lines: 80, functions: 80, branches: 80, statements: 80 },
  },
}
```

**Setup file** (`src/setup-tests.ts`) imports `@testing-library/jest-dom` to make DOM matchers like `toBeInTheDocument()` available globally.

### Coverage Exclusions

The following are excluded from coverage measurement:

- `*.test.{ts,tsx}` and `__tests__/` folders
- `src/setup-tests.ts`
- `src/main.tsx` (entry point)
- `src/stories/**` (Storybook files)
- `*.d.ts`, `types.ts`, `index.ts` (type/re-export only files)
- `src/app/shared/constants/**`

---

## File & Folder Conventions

Tests live in a `__tests__/` folder co-located with the file under test:

```
src/
└── app/
    ├── api/
    │   ├── __tests__/
    │   │   └── axios-instance.test.ts
    │   └── interceptors/
    │       └── __tests__/
    │           ├── request-interceptors.test.ts
    │           └── response-interceptors.test.ts
    ├── features/
    │   └── dashboard/
    │       ├── layout/
    │       │   └── __tests__/
    │       │       └── dashboard.test.tsx
    │       └── services/
    │           └── __tests__/
    │               └── post-service.test.ts
    └── shared/
        ├── components/
        │   └── button/
        │       └── __tests__/
        │           ├── button.test.tsx
        │           └── __snapshots__/
        │               └── button.test.tsx.snap
        └── hooks/
            └── __tests__/
                └── use-toggle.test.tsx
```

---

## Test Types

### 1. Component Tests

Render the component and assert on the DOM using `render` and `screen` from React Testing Library.

```tsx
// src/app/shared/components/button/__tests__/button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Button } from '../button'

describe('Button component', () => {
  it('should render correctly', () => {
    render(<Button testId="test-button">Click me</Button>)
    expect(screen.getByTestId('test-button')).toBeInTheDocument()
  })

  it('should call onClick handler when clicked', () => {
    const handleClick = vi.fn()
    render(
      <Button testId="test-button" onClick={handleClick}>
        Click me
      </Button>,
    )
    fireEvent.click(screen.getByTestId('test-button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('should be disabled when disabled prop is true', () => {
    render(
      <Button testId="test-button" disabled>
        Click me
      </Button>,
    )
    expect(screen.getByTestId('test-button')).toBeDisabled()
  })
})
```

**Snapshot tests** lock in the rendered HTML for multiple visual variants:

```tsx
it('should match snapshot for primary button', () => {
  const { asFragment } = render(<Button variant="primary">Primary</Button>)
  expect(asFragment()).toMatchSnapshot()
})
```

Snapshots are stored in `__snapshots__/` and committed. Update them with `npm test -- --update-snapshots`.

---

### 2. Custom Hook Tests

Use `renderHook` and `act` from React Testing Library to test hooks in isolation.

```tsx
// src/app/shared/hooks/__tests__/use-toggle.test.tsx
import { renderHook, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { useToggle } from '../use-toggle'

describe('useToggle', () => {
  it('should initialise with false by default', () => {
    const { result } = renderHook(() => useToggle())
    expect(result.current.value).toBe(false)
  })

  it('should toggle from false to true', () => {
    const { result } = renderHook(() => useToggle(false))
    act(() => {
      result.current.toggle()
    })
    expect(result.current.value).toBe(true)
  })
})
```

`act()` is required when a hook call triggers a state update — it ensures React flushes the update before assertions run.

---

### 3. Service / API Tests

#### Testing the Axios instance directly

Assert configuration properties and that interceptors are attached:

```ts
// src/app/api/__tests__/axios-instance.test.ts
import { describe, it, expect } from 'vitest'
import { apiClient } from '../axios-instance'

describe('apiClient', () => {
  it('should have the correct baseURL', () => {
    expect(apiClient.defaults.baseURL).toBe('http://localhost:4000/api')
  })

  it('should have request interceptors attached', () => {
    const handlers = (apiClient.interceptors.request as any).handlers
    expect(handlers.length).toBeGreaterThan(0)
  })
})
```

#### Mocking the API client in service tests

Use `vi.mock()` at the top of the file (before any imports) to replace the module with controlled stubs:

```ts
// src/app/features/dashboard/services/__tests__/post-service.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('@/app/api', () => ({
  apiClient: { get: vi.fn(), post: vi.fn() },
}))

import { apiClient } from '@/app/api'
import { PostService } from '../post-service'

describe('PostService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('getAllPosts should call GET /posts', async () => {
    const mockPosts = [{ id: 1, title: 'Test' }]
    vi.mocked(apiClient.get).mockResolvedValue(mockPosts)

    const result = await PostService.getAllPosts()

    expect(apiClient.get).toHaveBeenCalledWith('/posts')
    expect(result).toEqual(mockPosts)
  })
})
```

---

### 4. Interceptor Tests

Interceptor functions are exported and tested as pure functions:

```ts
// src/app/api/interceptors/__tests__/request-interceptors.test.ts
import { describe, it, expect } from 'vitest'
import { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import {
  requestInterceptor,
  requestErrorInterceptor,
} from '../request-interceptors'

describe('requestInterceptor', () => {
  it('should return the config unchanged', () => {
    const config = { headers: {} } as InternalAxiosRequestConfig
    expect(requestInterceptor(config)).toBe(config)
  })
})

describe('requestErrorInterceptor', () => {
  it('should reject with the given error', async () => {
    const error = new AxiosError('Network error')
    await expect(requestErrorInterceptor(error)).rejects.toBe(error)
  })
})
```

---

## Test Structure — AAA Pattern

All tests follow **Arrange → Act → Assert**:

```ts
it('calculates correctly', () => {
  // Arrange
  const input = [1, 0, 0]

  // Act
  const result = someFunction(input)

  // Assert
  expect(result).toBe(expectedValue)
})
```

---

## Path Aliases

The same aliases configured in `vite.config.ts` work inside test files:

```ts
import { apiClient } from '@/app/api' // → src/app/api
import { Button } from '@shared/components/button' // → src/app/shared/components/button
```

---

## Mocking Patterns

| Need                            | How                                            |
| ------------------------------- | ---------------------------------------------- |
| Spy on a function               | `vi.fn()`                                      |
| Mock an entire module           | `vi.mock('@/path/to/module', () => ({ ... }))` |
| Type-safe mock access           | `vi.mocked(fn).mockResolvedValue(...)`         |
| Reset mocks between tests       | `vi.clearAllMocks()` in `beforeEach`           |
| Restore original implementation | `vi.restoreAllMocks()` in `afterEach`          |

`vi.mock()` is hoisted to the top of the file by Vitest, so always place `vi.mock()` calls before the corresponding imports.

---

## Coverage Requirements

All four thresholds must stay at or above **80%**:

| Metric     | Threshold |
| ---------- | --------- |
| Lines      | 80%       |
| Functions  | 80%       |
| Branches   | 80%       |
| Statements | 80%       |

If `npm run test:coverage` exits with a non-zero code, one or more thresholds have been breached. Check the terminal output or open `coverage/index.html` to see which files are under-covered.

---

## Adding New Tests

1. Create a `__tests__/` folder next to the file you are testing.
2. Name the test file `<source-file>.test.tsx` (or `.ts` for non-JSX).
3. Follow the AAA pattern and keep each `it` block focused on one behaviour.
4. For components, prefer `getByTestId` / `getByRole` queries over `getByText` when the text might change.
5. For services, always mock the HTTP layer with `vi.mock` and clear mocks in `beforeEach`.
6. Run `npm run test:coverage` before committing to confirm thresholds are met.
