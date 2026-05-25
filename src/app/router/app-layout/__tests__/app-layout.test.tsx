import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { MemoryRouter, Route, Routes } from 'react-router'
import { AppLayout } from '../app-layout'

vi.mock('../../sidebar/sidebar', () => ({
  Sidebar: () => <div data-testid="sidebar">Sidebar</div>,
}))

function renderAppLayout() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<div>Page Content</div>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )
}

describe('AppLayout', () => {
  it('should render the Sidebar', () => {
    renderAppLayout()
    expect(screen.getByTestId('sidebar')).toBeInTheDocument()
  })

  it('should render the main element', () => {
    renderAppLayout()
    expect(screen.getByRole('main')).toBeInTheDocument()
  })

  it('should render outlet child content', () => {
    renderAppLayout()
    expect(screen.getByText('Page Content')).toBeInTheDocument()
  })
})
