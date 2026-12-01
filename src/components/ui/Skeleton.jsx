/** A grey shimmering block shown while real content is loading. Size it with Tailwind classes. */
export function Skeleton({ className = '' }) {
  return <div className={`skeleton ${className}`} aria-hidden="true" />
}

/** Placeholder for a page that is still downloading (shown by <Suspense> in Layout). */
export function PageSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading page">
      <span className="sr-only">Loading…</span>
      <section className="bg-gradient-to-b from-sand to-page pb-10 pt-12 md:pt-20">
        <div className="container grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-4">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-12 w-4/5 md:h-14" />
            <Skeleton className="h-12 w-3/5 md:h-14" />
            <Skeleton className="mt-6 h-5 w-2/3" />
            <Skeleton className="h-4 w-full max-w-md" />
            <Skeleton className="h-4 w-5/6 max-w-md" />
            <div className="flex gap-3 pt-3">
              <Skeleton className="h-11 w-44 !rounded-full" />
              <Skeleton className="h-11 w-32 !rounded-full" />
            </div>
          </div>
          <Skeleton className="mx-auto h-[300px] w-full max-w-[420px] !rounded-2xl" />
        </div>
      </section>
      <section className="py-10">
        <div className="container grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          <div className="card space-y-5 p-6 md:p-9">
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-8 w-1/2" />
            <div className="grid gap-4 sm:grid-cols-2">
              {[0, 1, 2, 3, 4, 5].map((i) => <Skeleton key={i} className="h-11" />)}
            </div>
            <Skeleton className="h-24" />
            <Skeleton className="h-12 !rounded-xl" />
          </div>
          <div className="space-y-4">
            {[0, 1, 2].map((i) => <Skeleton key={i} className="h-20 !rounded-xl" />)}
          </div>
        </div>
      </section>
    </div>
  )
}
