import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Settings } from '../settings'

describe('Settings', () => {
  it('should render Settings text', () => {
    render(<Settings />)
    expect(screen.getByText('Settings')).toBeInTheDocument()
  })
})
