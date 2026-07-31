type SectionLabelProps = {
  children: string
  /** Set on dark surfaces to flip the ink. */
  dark?: boolean
}

/** The small uppercase eyebrow that opens every section. */
export default function SectionLabel({ children, dark = false }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-[#e8702a]" />
      <span
        className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
          dark ? 'text-white/60' : 'text-neutral-500'
        }`}
      >
        {children}
      </span>
    </div>
  )
}
