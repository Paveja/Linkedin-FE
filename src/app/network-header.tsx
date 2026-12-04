'use client';

import { House, LogOut, UserRound } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { apiRequest } from '@/lib/api';
import { useSession } from './session-provider';

export function NetworkHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { member, status, clearMember } = useSession();
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState('');

  async function signOut() {
    setSigningOut(true);
    setError('');
    try {
      await apiRequest<void>('/api/auth/logout', { method: 'POST' });
      clearMember();
      router.replace('/auth');
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not sign out.');
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <header className="border-border bg-card border-b">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link className="font-semibold tracking-tight" href="/">
          Professional Network
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-3">
          {member && (
            <>
              <Link
                aria-current={pathname === '/' ? 'page' : undefined}
                className="text-muted-foreground hover:text-foreground aria-[current=page]:border-primary aria-[current=page]:text-primary focus-visible:outline-ring flex min-h-11 items-center gap-2 border-b-2 border-transparent px-3 text-sm transition-colors focus-visible:outline-2 aria-[current=page]:font-medium"
                href="/"
              >
                <House aria-hidden="true" size={18} />
                <span className="hidden sm:inline">Feed</span>
              </Link>
              <Link
                aria-current={pathname === '/profile' ? 'page' : undefined}
                className="text-muted-foreground hover:text-foreground aria-[current=page]:border-primary aria-[current=page]:text-primary focus-visible:outline-ring flex min-h-11 items-center gap-2 border-b-2 border-transparent px-3 text-sm transition-colors focus-visible:outline-2 aria-[current=page]:font-medium"
                href="/profile"
              >
                <UserRound aria-hidden="true" size={18} />
                <span className="hidden sm:inline">My profile</span>
              </Link>
              <span className="hidden max-w-40 truncate pl-2 text-sm font-medium md:inline">
                {status === 'ready' ? member.name : 'Loading profile'}
              </span>
              <button
                className="text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-ring flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm transition-colors focus-visible:outline-2 disabled:opacity-60"
                disabled={signingOut}
                onClick={signOut}
                type="button"
              >
                <LogOut aria-hidden="true" size={18} />
                <span className="hidden sm:inline">
                  {signingOut ? 'Signing out…' : 'Sign out'}
                </span>
              </button>
            </>
          )}
          {!member && status === 'ready' && (
            <Link
              className="text-primary hover:bg-muted focus-visible:outline-ring flex min-h-11 items-center rounded-lg px-3 text-sm font-medium focus-visible:outline-2"
              href="/auth"
            >
              Sign in
            </Link>
          )}
        </nav>
      </div>
      {error && (
        <p className="text-destructive mx-auto max-w-6xl px-4 pb-2 text-sm" role="alert">
          {error}
        </p>
      )}
    </header>
  );
}
