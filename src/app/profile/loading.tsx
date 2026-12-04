export default function ProfileLoading() {
  return (
    <div
      className="mx-auto max-w-3xl space-y-4 px-4 py-8 sm:px-6"
      role="status"
      aria-label="Loading profile"
    >
      <div className="bg-muted h-8 w-40 animate-pulse rounded-lg" />
      <div className="bg-muted h-64 animate-pulse rounded-xl" />
    </div>
  );
}
