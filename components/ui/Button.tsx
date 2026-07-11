import { cn } from '@/lib/utils'
import type { ButtonHTMLAttributes } from 'react'
import type { ReactNode } from 'react'
import Link from 'next/link'

// ── Types ──────────────────────────────────────────────────────────────────

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost'
type Size    = 'sm' | 'md' | 'lg' | 'xl'

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  variant?:  Variant
  size?:     Size
  className?: string
  children:  ReactNode
  href?:     undefined
}

interface LinkProps {
  href:       string
  variant?:   Variant
  size?:      Size
  className?: string
  children:   ReactNode
  external?:  boolean
}

// ── Styles ─────────────────────────────────────────────────────────────────

const variantStyles: Record<Variant, string> = {
  primary:
    'bg-gold-500 text-navy-900 hover:bg-gold-400 shadow-gold hover:shadow-gold/50 font-bold',
  secondary:
    'bg-navy-900 text-white hover:bg-navy-800 shadow-navy font-bold',
  outline:
    'border-2 border-gold-500 text-gold-600 hover:bg-gold-500 hover:text-navy-900 font-semibold',
  ghost:
    'text-navy-900 hover:bg-navy-900/5 font-medium',
}

const sizeStyles: Record<Size, string> = {
  sm:  'px-4 py-2   text-sm  rounded-lg',
  md:  'px-6 py-2.5 text-sm  rounded-xl',
  lg:  'px-7 py-3.5 text-base rounded-xl',
  xl:  'px-8 py-4   text-lg  rounded-xl',
}

const base = 'inline-flex items-center justify-center gap-2 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

function getStyles(variant: Variant, size: Size, className?: string) {
  return cn(base, variantStyles[variant], sizeStyles[size], className)
}

// ── Components ─────────────────────────────────────────────────────────────

export function Button({
  variant  = 'primary',
  size     = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={getStyles(variant, size, className)} {...props}>
      {children}
    </button>
  )
}

export function ButtonLink({
  href,
  variant  = 'primary',
  size     = 'md',
  external = false,
  className,
  children,
}: LinkProps) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={getStyles(variant, size, className)}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={getStyles(variant, size, className)}>
      {children}
    </Link>
  )
}
