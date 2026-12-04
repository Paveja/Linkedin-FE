'use client';

import { useEffect } from 'react';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unexpected route error:', error);
  }, [error]);

  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-2xl font-semibold">This page could not be loaded</h1>
      <p className="text-muted-foreground mt-2" role="alert">
        Something went wrong. Please try again.
      </p>
      <button
        className="bg-primary text-primary-foreground mt-5 min-h-11 rounded-lg px-4 font-semibold"
        onClick={reset}
        type="button"
      >
        Try again
      </button>
    </div>
  );
}
