export function PageFallback() {
  return (
    <div className="mx-auto w-full max-w-6xl animate-pulse px-4 py-16 sm:px-6 sm:py-24">
      <div className="h-3 w-24 rounded-full bg-muted" />
      <div className="mt-6 h-14 w-2/3 rounded-xl bg-muted" />
      <div className="mt-6 h-28 max-w-2xl rounded-xl bg-muted" />
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <div className="h-40 rounded-2xl bg-muted" />
        <div className="h-40 rounded-2xl bg-muted" />
        <div className="h-40 rounded-2xl bg-muted" />
      </div>
    </div>
  )
}
