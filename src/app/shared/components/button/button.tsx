import classNames from 'classnames'
import { type ButtonProps, type ButtonSize, type ButtonVariant } from './types'

const BASE_CLASSES =
  'inline-flex items-center justify-center rounded border-0 cursor-pointer transition-all duration-200 font-sans'

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-white hover:bg-primary-hover disabled:bg-[#e0e0e0] disabled:text-[#a0a0a0] disabled:cursor-not-allowed disabled:pointer-events-none',
  secondary:
    'bg-secondary text-white hover:bg-secondary-hover disabled:bg-[#e0e0e0] disabled:text-[#a0a0a0] disabled:cursor-not-allowed disabled:pointer-events-none',
  tertiary:
    'bg-transparent text-primary border border-primary hover:bg-blue-50 disabled:bg-[#e0e0e0] disabled:text-[#a0a0a0] disabled:cursor-not-allowed disabled:pointer-events-none',
}

function getSizeClasses(size?: ButtonSize): string {
  if (size === 'small') return 'py-1.5 px-3 text-[0.85rem]'
  if (size === 'large') return 'py-3.5 px-7 text-xl'
  return 'py-2.5 px-5 text-base'
}

export function Button({
  children,
  onClick,
  disabled = false,
  className = '',
  type = 'button',
  variant = 'primary',
  size,
  testId,
}: ButtonProps) {
  return (
    <button
      data-testid={testId}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classNames(
        BASE_CLASSES,
        VARIANT_CLASSES[variant],
        getSizeClasses(size),
        className,
      )}
    >
      {children}
    </button>
  )
}
