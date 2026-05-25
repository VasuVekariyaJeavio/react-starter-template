import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import { MemoryRouter } from 'react-router'
import { Sidebar } from '../sidebar'

function renderSidebar() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <Sidebar />
    </MemoryRouter>,
  )
}

describe('Sidebar', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('data-theme')
  })

  it('should render Dashboard nav link', () => {
    renderSidebar()
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
  })

  it('should render Settings nav link', () => {
    renderSidebar()
    expect(screen.getByText('Settings')).toBeInTheDocument()
  })

  it('should show Dark Mode button by default', () => {
    renderSidebar()
    expect(screen.getByText('🌙 Dark Mode')).toBeInTheDocument()
  })

  it('should set light theme on initial render', () => {
    renderSidebar()
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
  })

  it('should switch to dark theme on toggle click', () => {
    renderSidebar()
    fireEvent.click(screen.getByText('🌙 Dark Mode'))
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    expect(screen.getByText('☀️ Light Mode')).toBeInTheDocument()
  })

  it('should switch back to light theme on second click', () => {
    renderSidebar()
    fireEvent.click(screen.getByText('🌙 Dark Mode'))
    fireEvent.click(screen.getByText('☀️ Light Mode'))
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
  })
})
