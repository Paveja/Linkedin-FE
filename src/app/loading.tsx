export default function Loading() {
  return (
    <div
      className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 md:grid-cols-[16rem_minmax(0,42rem)] md:justify-center"
      role="status"
      aria-label="Loading feed"
    >
      <div className="bg-muted hidden h-56 animate-pulse rounded-xl md:block" />
      <div className="space-y-4">
        <div className="bg-muted h-8 w-32 animate-pulse rounded-lg" />
        <div className="bg-muted h-44 animate-pulse rounded-xl" />
        <div className="bg-muted h-36 animate-pulse rounded-xl" />
      </div>
    </div>
  );
}
