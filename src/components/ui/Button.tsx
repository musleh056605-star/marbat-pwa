import { clsx } from 'clsx'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  children: ReactNode
  fullWidth?: boolean
}

export function Button({
  variant = 'primary',
  children,
  fullWidth,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        'font-semibold transition-transform duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
        variant === 'primary' &&
          'rounded-full bg-gradient-to-l from-gold to-gold-deep text-white py-3.5 px-6 shadow-sm',
        variant === 'secondary' &&
          'rounded-full bg-sand text-brown py-2.5 px-5 font-medium',
        variant === 'ghost' &&
          'rounded-full text-muted hover:text-ink py-2 px-4',
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
