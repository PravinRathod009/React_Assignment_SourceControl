import { Component } from 'react'
import { CloudOff, TriangleAlert } from 'lucide-react'

/**
 * Safety net around the page area. If a page can't load (for example a lazy chunk that was never
 * saved and the device is offline) we show a friendly message instead of a blank screen.
 * The header and footer keep working.
 */
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.error('[page failed to load]', error)
  }

  render() {
    if (!this.state.failed) return this.props.children
    const offline = typeof navigator !== 'undefined' && navigator.onLine === false
    const Icon = offline ? CloudOff : TriangleAlert
    return (
      <section className="container grid min-h-[55vh] place-items-center py-20 text-center" role="alert">
        <div className="max-w-md">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-sand text-gold"><Icon size={26} /></span>
          <h1 className="mt-5 text-2xl font-semibold">{offline ? 'You’re offline' : 'This page didn’t load'}</h1>
          <p className="mt-2 text-sm text-muted">
            {offline
              ? 'This page hasn’t been saved on your device yet. Reconnect to the internet and try again — pages you have already opened still work offline.'
              : 'Something went wrong while loading this page. Please try again.'}
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>Reload page</button>
            <a href="/" className="btn btn-ghost">Go home</a>
          </div>
        </div>
      </section>
    )
  }
}
