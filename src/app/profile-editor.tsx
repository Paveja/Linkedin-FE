'use client';

import Link from 'next/link';
import { useSession } from './session-provider';
import { ProfileForm } from './profile-form';

export function ProfileEditor() {
  const { member, status, error, refreshSession } = useSession();

  if (status === 'loading') {
    return (
      <div
        className="mx-auto max-w-3xl space-y-4 px-4 py-8 sm:px-6"
        role="status"
        aria-label="Loading profile"
      >
        <div className="bg-muted h-10 w-52 animate-pulse rounded-lg" />
        <div className="bg-muted h-64 animate-pulse rounded-xl" />
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <p className="text-destructive" role="alert">
          {error}
        </p>
        <button
          className="bg-primary text-primary-foreground mt-4 min-h-11 rounded-lg px-4 font-medium"
          onClick={refreshSession}
          type="button"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!member) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold">Sign in to view your profile</h1>
        <Link
          className="bg-primary text-primary-foreground mt-4 inline-flex min-h-11 items-center rounded-lg px-4 font-medium"
          href="/auth"
        >
          Continue to sign in
        </Link>
      </div>
    );
  }

  return (
    <section className="content-enter mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-balance">Your profile</h1>
      </header>
      <ProfileForm key={member.id} member={member} />
    </section>
  );
}
