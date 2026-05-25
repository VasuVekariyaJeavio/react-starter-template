import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Button } from '../button'

describe('Button component', () => {
  it('should render correctly', () => {
    render(<Button testId="test-button">Click me</Button>)
    const buttonElement = screen.getByTestId('test-button')
    expect(buttonElement).toBeInTheDocument()
  })

  it('should call onClick handler when clicked', () => {
    const handleClick = vi.fn()
    render(
      <Button testId="test-button" onClick={handleClick}>
        Click me
      </Button>,
    )
    const buttonElement = screen.getByTestId('test-button')
    fireEvent.click(buttonElement)
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('should be disabled when disabled prop is true', () => {
    render(
      <Button testId="test-button" disabled>
        Click me
      </Button>,
    )
    const buttonElement = screen.getByTestId('test-button')
    expect(buttonElement).toBeDisabled()
  })

  it('should match snapshot for primary button', () => {
    const { asFragment } = render(
      <Button variant="primary">Primary Button</Button>,
    )
    expect(asFragment()).toMatchSnapshot()
  })

  it('should match snapshot for secondary button', () => {
    const { asFragment } = render(
      <Button variant="secondary">Secondary Button</Button>,
    )
    expect(asFragment()).toMatchSnapshot()
  })

  it('should match snapshot for disabled button', () => {
    const { asFragment } = render(<Button disabled>Disabled Button</Button>)
    expect(asFragment()).toMatchSnapshot()
  })

  it('should match snapshot for small button', () => {
    const { asFragment } = render(<Button size="small">Small Button</Button>)
    expect(asFragment()).toMatchSnapshot()
  })

  it('should match snapshot for large button', () => {
    const { asFragment } = render(<Button size="large">Large Button</Button>)
    expect(asFragment()).toMatchSnapshot()
  })
})
