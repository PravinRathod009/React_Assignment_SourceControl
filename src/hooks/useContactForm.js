import { useCallback, useRef, useState } from 'react'
import { validateForm, validators } from '../utils/validators'
import { submitToGoogleSheet } from '../services/googleSheets'
import { TOPICS } from '../data/contact'

const INITIAL = { firstName: '', lastName: '', email: '', company: '', phone: '', role: '', topic: '', message: '', consent: false, website: '' }

/** All form state + validation + submission in one place, so the component stays presentational. */
export function useContactForm() {
  const [values, setValues] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [serverError, setServerError] = useState('')
  const openedAt = useRef(Date.now())

  const setField = useCallback((name, value) => {
    setValues((v) => ({ ...v, [name]: value }))
    // Clear a field's error as soon as the user fixes it
    setErrors((e) => (e[name] && !validators[name]?.(value) ? { ...e, [name]: '' } : e))
  }, [])

  const blurField = useCallback((name) => {
    setErrors((e) => ({ ...e, [name]: validators[name] ? validators[name](values[name]) : '' }))
  }, [values])

  const submit = useCallback(async (ev) => {
    ev.preventDefault()
    const errs = validateForm(values)
    setErrors(errs)
    const firstBad = Object.keys(errs)[0]
    if (firstBad) {
      document.getElementById(`f-${firstBad}`)?.focus()
      return
    }
    // Spam defences: hidden honeypot filled, or form submitted impossibly fast → pretend success.
    if (values.website || Date.now() - openedAt.current < 2500) { setStatus('success'); return }

    setStatus('submitting'); setServerError('')
    try {
      const topic = TOPICS.find((t) => t.id === values.topic)?.t || values.topic
      await submitToGoogleSheet({
        firstName: values.firstName.trim(), lastName: values.lastName.trim(), email: values.email.trim(),
        company: values.company.trim(), phone: values.phone.trim(), role: values.role,
        topic, message: values.message.trim(), consent: 'Yes',
      })
      setStatus('success')
    } catch (err) {
      setServerError(err.message || 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }, [values])

  const reset = useCallback(() => { setValues(INITIAL); setErrors({}); setStatus('idle'); openedAt.current = Date.now() }, [])

  return { values, errors, status, serverError, setField, blurField, submit, reset }
}
