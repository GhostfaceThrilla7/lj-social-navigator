'use client'
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
}

const variantClasses: Record<string, string> = {
  primary: 'bg-[var(--color-coral)] text-white hover:brightness-105 shadow-[var(--shadow-soft)]',
  secondary: 'bg-[var(--color-sky)] text-[var(--color-text)] hover:brightness-105',
  ghost: 'bg-transparent text-[var(--color-text)] hover:bg-black/5',
  danger: 'bg-red-500 text-white hover:bg-red-600',
}
const sizeClasses: Record<string, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className = '', children, ...props }, ref) => (
    <button
      ref={ref}
      className={`touch-target rounded-[var(--radius-pill)] font-semibold transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
)
Button.displayName = 'Button'
