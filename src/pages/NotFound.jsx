import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container grid min-h-[60vh] place-items-center py-24 text-center">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-4xl font-semibold">This page wandered off.</h1>
        <p className="mt-3 text-muted">Let’s get you back to something governed.</p>
        <Link to="/" className="btn btn-primary mt-8">Back to home</Link>
      </div>
    </section>
  )
}
