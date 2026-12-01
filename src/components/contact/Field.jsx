/** Label + control + accessible error message. `children` receives the props the control needs. */
export default function Field({ id, label, required, optional, error, hint, className = '', children }) {
  const errId = `${id}-err`
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-ink">
        {label}{required && <span className="text-gold"> *</span>}{optional && <span className="ml-1 font-normal text-muted">(optional)</span>}
      </label>
      {children({ id, 'aria-invalid': error ? 'true' : undefined, 'aria-describedby': error ? errId : undefined })}
      {hint && !error && <p className="mt-1 text-[11px] text-muted">{hint}</p>}
      {error && <p id={errId} role="alert" className="mt-1.5 flex items-center gap-1 text-[12px] font-medium text-red-600 animate-pop dark:text-red-400">{error}</p>}
    </div>
  )
}
