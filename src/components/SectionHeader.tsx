type SectionHeaderProps = {
  label?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
}

export function SectionHeader({
  label,
  title,
  description,
  align = 'left',
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={`${align === 'center' ? 'text-center' : ''} max-w-3xl`}>
      {label && (
        <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-accent">
          {label}
        </span>
      )}
      <h2
        className={`text-balance text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl ${
          light ? 'text-cream' : 'text-cream'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-muted">
          {description}
        </p>
      )}
    </div>
  )
}
