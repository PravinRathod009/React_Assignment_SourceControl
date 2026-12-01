// Pure validation helpers for the contact form (easy to unit-test).
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|live|aol|icloud|proton(mail)?)\./i
// Set to true to require company email addresses (rejects gmail/yahoo/outlook/etc.)
export const BLOCK_FREE_EMAIL = false

export const validators = {
  firstName: (v) => (!v.trim() ? 'Please enter your first name.' : v.trim().length < 2 ? 'First name looks too short.' : ''),
  lastName: (v) => (!v.trim() ? 'Please enter your last name.' : ''),
  email: (v) => {
    if (!v.trim()) return 'Please enter your work email.'
    if (!EMAIL_RE.test(v.trim())) return 'Enter a valid email address.'
    if (BLOCK_FREE_EMAIL && FREE_MAIL.test(v.trim())) return 'Please use your work email address.'
    return ''
  },
  company: (v) => (!v.trim() ? 'Please enter your company name.' : ''),
  phone: (v) => {
    const digits = v.replace(/\D/g, '')
    if (!v.trim()) return 'Please enter your phone number.'
    if (!/^[+\d\s().-]+$/.test(v) || digits.length < 7 || digits.length > 15) return 'Enter a valid phone number (7–15 digits).'
    return ''
  },
  role: (v) => (!v ? 'Please select your role.' : ''),
  topic: (v) => (!v ? 'Please choose what we can help you with.' : ''),
  message: (v) => (v.length > 2000 ? 'Message is too long (max 2000 characters).' : ''),
  consent: (v) => (!v ? 'Please agree so we can contact you.' : ''),
}

/** Returns an object of { field: errorMessage } — empty object means valid. */
export function validateForm(values) {
  const errors = {}
  for (const key of Object.keys(validators)) {
    const msg = validators[key](values[key])
    if (msg) errors[key] = msg
  }
  return errors
}
