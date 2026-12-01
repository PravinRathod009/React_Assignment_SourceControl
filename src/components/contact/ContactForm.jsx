import { ArrowRight, ChevronDown, CircleCheck, Loader2, TriangleAlert } from 'lucide-react'
import { Link } from 'react-router-dom'
import Field from './Field'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import { useContactForm } from '../../hooks/useContactForm'
import { ROLES, TOPICS } from '../../data/contact'
import { SITE } from '../../config/site'

export default function ContactForm() {
  const { values: v, errors, status, serverError, setField, blurField, submit, reset } = useContactForm()
  const busy = status === 'submitting'
  const bind = (name) => ({
    value: v[name], disabled: busy,
    onChange: (e) => setField(name, e.target.value),
    onBlur: () => blurField(name),
  })

  if (status === 'success') {
    return (
      <div id="form" className="card scroll-mt-32 p-8 text-center md:p-12" role="status">
        <span className="mx-auto grid h-14 w-14 animate-pop place-items-center rounded-full bg-emerald-100 text-emerald-600"><CircleCheck size={28} /></span>
        <h2 className="mt-5 text-2xl font-semibold">Thanks — we’ve got your message.</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted">A real person on the SourceControl team will reply within one business day to <b className="text-ink">{v.email || 'your inbox'}</b>.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/" className="btn btn-primary">Back to home</Link>
          <button type="button" onClick={reset} className="btn btn-ghost">Send another</button>
        </div>
      </div>
    )
  }

  return (
    <Reveal>
      <form id="form" onSubmit={submit} noValidate className="card relative scroll-mt-32 overflow-hidden p-6 md:p-9">
        <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-goldsoft to-transparent" aria-hidden="true" />
        <p className="eyebrow">Send us a message</p>
        <h2 className="mt-2 text-2xl font-semibold md:text-3xl">Start the conversation.</h2>
        <p className="mt-1.5 text-sm text-muted">Tell us about your AI environment and what you’re looking to achieve.</p>

        <div className="mt-7 grid gap-x-4 gap-y-5 sm:grid-cols-2">
          <Field id="f-firstName" label="First name" required error={errors.firstName}>
            {(p) => <input {...p} {...bind('firstName')} className="input" placeholder="First name" autoComplete="given-name" />}
          </Field>
          <Field id="f-lastName" label="Last name" required error={errors.lastName}>
            {(p) => <input {...p} {...bind('lastName')} className="input" placeholder="Last name" autoComplete="family-name" />}
          </Field>
          <Field id="f-email" label="Work email" required error={errors.email}>
            {(p) => <input {...p} {...bind('email')} type="email" inputMode="email" className="input" placeholder="name@company.com" autoComplete="email" />}
          </Field>
          <Field id="f-company" label="Company" required error={errors.company}>
            {(p) => <input {...p} {...bind('company')} className="input" placeholder="Your company name" autoComplete="organization" />}
          </Field>
          <Field id="f-phone" label="Phone No" required error={errors.phone}>
            {(p) => <input {...p} {...bind('phone')} type="tel" inputMode="tel" className="input" placeholder="9876543210" autoComplete="tel" />}
          </Field>
          <Field id="f-role" label="Role" required error={errors.role}>
            {(p) => (
              <div className="relative">
                <select {...p} {...bind('role')} className={`input appearance-none pr-9 ${v.role ? '' : 'text-muted/70'}`}>
                  <option value="">Select your role</option>
                  {ROLES.map((r) => <option key={r}>{r}</option>)}
                </select>
                <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
              </div>
            )}
          </Field>
        </div>

        <fieldset className="mt-6" aria-describedby={errors.topic ? 'f-topic-err' : undefined}>
          <legend className="mb-2 text-xs font-semibold">What can we help you with?<span className="text-gold"> *</span></legend>
          <div id="f-topic" tabIndex={-1} className="grid gap-2.5 sm:grid-cols-2">
            {TOPICS.map((t) => {
              const on = v.topic === t.id
              return (
                <label key={t.id} className={`group flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition duration-200 hover:border-goldsoft ${on ? 'border-goldsoft bg-goldsoft/10 shadow-card' : 'border-line bg-page'}`}>
                  <input type="radio" name="topic" value={t.id} checked={on} disabled={busy} onChange={() => setField('topic', t.id)} className="peer sr-only" />
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition ${on ? 'bg-navy text-white dark:text-night' : 'bg-sand text-muted'}`}><Icon name={t.icon} size={14} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold">{t.t}</span>
                    <span className="block text-[11px] leading-snug text-muted">{t.d}</span>
                  </span>
                  <span className={`grid h-4 w-4 place-items-center rounded-full border transition peer-focus-visible:ring-2 peer-focus-visible:ring-goldsoft ${on ? 'border-goldsoft bg-goldsoft' : 'border-line'}`}>{on && <i className="h-1.5 w-1.5 rounded-full bg-night" />}</span>
                </label>
              )
            })}
          </div>
          {errors.topic && <p id="f-topic-err" role="alert" className="mt-1.5 animate-pop text-[12px] font-medium text-red-600 dark:text-red-400">{errors.topic}</p>}
        </fieldset>

        <Field id="f-message" label="Message" optional error={errors.message} className="mt-6">
          {(p) => <textarea {...p} {...bind('message')} rows={4} maxLength={2000} className="input resize-y" placeholder="Tell us about your AI environment, your goals, or any specific questions." />}
        </Field>

        {/* Honeypot — real users never see or fill this */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label>Website<input tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => setField('website', e.target.value)} /></label>
        </div>

        <div className="mt-5">
          <label className="flex cursor-pointer items-start gap-2.5 text-[12px] leading-snug text-muted">
            <input id="f-consent" type="checkbox" checked={v.consent} disabled={busy} onChange={(e) => setField('consent', e.target.checked)} aria-invalid={errors.consent ? 'true' : undefined} className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-line accent-[#c99a3a]" />
            <span>I agree that SourceControl may contact me regarding my enquiry. See our <a href="#" onClick={(e) => e.preventDefault()} className="font-medium text-ink underline underline-offset-2">Privacy Policy</a>.</span>
          </label>
          {errors.consent && <p role="alert" className="mt-1.5 animate-pop text-[12px] font-medium text-red-600 dark:text-red-400">{errors.consent}</p>}
        </div>

        {status === 'error' && (
          <div role="alert" className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-[13px] text-red-700 animate-pop dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
            <TriangleAlert size={16} className="mt-0.5 shrink-0" />
            <span>{serverError} You can also email us at <a className="font-semibold underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</span>
          </div>
        )}

        <button type="submit" disabled={busy} className="btn btn-primary mt-6 w-full !rounded-xl !py-3.5 text-[12px] uppercase tracking-[0.14em] disabled:cursor-wait disabled:opacity-80">
          {busy ? <><Loader2 size={15} className="animate-spin" />Sending…</> : <>Start the conversation <ArrowRight size={14} /></>}
        </button>
      </form>
    </Reveal>
  )
}
