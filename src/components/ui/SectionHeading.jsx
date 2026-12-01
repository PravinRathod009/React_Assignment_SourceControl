export default function SectionHeading({ eyebrow, title, children, align = 'center', as: Tag = 'h2', className = '' }) {
  const a = align === 'center' ? 'text-center items-center' : 'text-left items-start'
  return (
    <div className={`flex flex-col gap-3 ${a} ${className}`}>
      {eyebrow && (
        <span className="eyebrow inline-flex items-center gap-3">
          {align === 'center' && <i className="h-px w-5 bg-goldsoft/70" />}
          {eyebrow}
          <i className="h-px w-5 bg-goldsoft/70" />
        </span>
      )}
      <Tag className="text-3xl font-semibold leading-tight text-ink md:text-[40px]">{title}</Tag>
      {children}
    </div>
  )
}
