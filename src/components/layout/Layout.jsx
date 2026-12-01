import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import AnnouncementBar from './AnnouncementBar'
import Header from './Header'
import Footer from './Footer'
import ScrollManager from './ScrollManager'
import ErrorBoundary from './ErrorBoundary'
import PwaStatus from './PwaStatus'
import { PageSkeleton } from '../ui/Skeleton'


export default function Layout() {

  const { pathname } = useLocation()
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <ScrollManager />
      <div className="sticky top-0 z-50">
        <AnnouncementBar />
        <Header />
      </div>
      <main id="main">
        {/* Header/footer stay on screen; only this area shows a skeleton while a page downloads,
            or a friendly message if it fails. `key` resets the boundary when you change page. */}
        <ErrorBoundary key={pathname}>
          <Suspense fallback={<PageSkeleton />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <PwaStatus />
    </>
  )
}
