import { MapPin, UserRound } from 'lucide-react';
import Link from 'next/link';
import type { Member } from '@/lib/types';

export function ProfileSummary({ member }: { member: Member }) {
  const initials = member.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <aside className="border-border bg-card h-fit overflow-hidden rounded-xl border shadow-sm">
      <div className="bg-primary/10 h-16" />
      <div className="px-5 pb-5">
        <div className="border-card bg-primary text-primary-foreground -mt-8 flex size-16 items-center justify-center rounded-full border-4 text-xl font-semibold">
          {initials || <UserRound aria-hidden="true" />}
        </div>
        <h2 className="mt-3 text-xl font-semibold">{member.name}</h2>
        {member.headline && (
          <p className="text-muted-foreground mt-1 text-sm">{member.headline}</p>
        )}
        {member.location && (
          <p className="text-muted-foreground mt-3 flex items-center gap-2 text-sm">
            <MapPin aria-hidden="true" size={16} />
            {member.location}
          </p>
        )}
        <Link
          className="border-border text-primary hover:bg-muted focus-visible:outline-ring mt-5 inline-flex min-h-11 items-center rounded-lg border px-3 text-sm font-semibold transition focus-visible:outline-2"
          href="/profile"
        >
          View and edit profile
        </Link>
      </div>
    </aside>
  );
}
