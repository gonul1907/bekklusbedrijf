import { cn } from '@/lib/utils'

interface SectionTitleProps {
  label?:     string
  title:      string
  highlight?: string
  subtitle?:  string
  centered?:  boolean
  light?:     boolean
  className?: string
}

/**
 * Reusable section heading with optional badge label and highlighted word.
 */
export default function SectionTitle({
  label,
  title,
  highlight,
  subtitle,
  centered  = true,
  light     = false,
  className,
}: SectionTitleProps) {
  // Replace `highlight` in `title` with a gold-coloured span
  const renderTitle = () => {
    if (!highlight) return title
    const parts = title.split(highlight)
    return (
      <>
        {parts[0]}
        <span className="text-gradient-gold">{highlight}</span>
        {parts[1]}
      </>
    )
  }

  return (
    <div className={cn(centered && 'text-center', className)}>
      {label && (
        <span
          className={cn(
            'inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-4',
            light ? 'text-gold-400' : 'text-gold-600',
          )}
        >
          <span className="w-6 h-px bg-current" />
          {label}
          <span className="w-6 h-px bg-current" />
        </span>
      )}

      <h2
        className={cn(
          'font-bold leading-tight',
          light ? 'text-white' : 'text-navy-900',
          'text-3xl sm:text-4xl lg:text-5xl',
        )}
      >
        {renderTitle()}
      </h2>

      {subtitle && (
        <p
          className={cn(
            'mt-4 text-base sm:text-lg max-w-2xl leading-relaxed',
            centered && 'mx-auto',
            light ? 'text-white/70' : 'text-navy-900/60',
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
