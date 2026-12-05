import { clsx } from 'clsx'
import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  padding?: boolean
}

export function Card({ children, className, padding = true }: CardProps) {
  return (
    <div
      className={clsx(
        'bg-white rounded-3xl shadow-[0_2px_12px_rgba(41,37,34,0.06)] border border-divider/60',
        padding && 'p-5',
        className
      )}
    >
      {children}
    </div>
  )
}
