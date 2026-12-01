import { SITE } from '../config/site'

/**
 * Sends a contact-form submission to a Google Sheet through a Google Apps Script Web App.
 * Setup instructions: google-apps-script/README.md
 *
 * Why `text/plain` + `no-cors`? Apps Script web apps don't answer CORS preflight requests.
 * A "simple" request (text/plain) skips the preflight, so the browser can POST straight to the
 * script. The response is opaque, so we treat a resolved fetch as success.
 */
export async function submitToGoogleSheet(payload) {
  const url = SITE.sheetUrl

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error('You’re offline. Your details are still in the form — reconnect and press send again.')
  }

  if (!url) {
    if (import.meta.env.DEV) {
      // Local development without a configured script: simulate so the UI can be tested.
      console.warn('[contact] VITE_GOOGLE_SCRIPT_URL is not set — simulating a successful submit.', payload)
      await new Promise((r) => setTimeout(r, 900))
      return { ok: true, simulated: true }
    }
    throw new Error('The contact form is not configured yet. Please email us directly.')
  }

  const body = JSON.stringify({ ...payload, submittedAt: new Date().toISOString(), page: location.href })
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    await fetch(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body, signal: controller.signal })
    return { ok: true }
  } catch (err) {
    throw new Error(err.name === 'AbortError' ? 'The request timed out. Please try again.' : 'Network error. Please check your connection and try again.')
  } finally {
    clearTimeout(timer)
  }
}
