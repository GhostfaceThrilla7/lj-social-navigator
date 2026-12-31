import { HTMLAttributes } from 'react'

export function Card({ className = '', children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-[var(--radius-soft)] bg-[var(--color-warm-white)] p-6 shadow-[var(--shadow-soft)] ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
