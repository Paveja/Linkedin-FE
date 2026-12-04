import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <p className="text-primary text-sm font-medium">Page not found</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">That page isn’t here</h1>
      <p className="text-muted-foreground mt-3">Return to your feed or sign in to continue.</p>
      <Link
        className="bg-primary text-primary-foreground mt-6 inline-flex min-h-11 items-center rounded-lg px-4 font-semibold"
        href="/"
      >
        Go to feed
      </Link>
    </div>
  );
}
