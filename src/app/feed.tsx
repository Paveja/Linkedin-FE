'use client';

import Link from 'next/link';
import { PostComposer } from './post-composer';
import { ProfileSummary } from './profile-summary';
import { useSession } from './session-provider';
import { usePosts } from './use-posts';
import { FeedPosts } from './feed-posts';

export function Feed() {
  const { member, status, error, refreshSession } = useSession();
  const posts = usePosts(status === 'ready' && member !== null);

  if (status === 'loading') {
    return (
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-8" role="status">
        Loading your feed…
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
      <section className="content-enter mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-3xl font-semibold tracking-tight text-balance">
          A professional community starts with you
        </h1>
        <p className="text-muted-foreground mt-3">
          Sign in to share updates and keep your profile current.
        </p>
        <Link
          className="bg-primary text-primary-foreground mt-6 inline-flex min-h-12 items-center rounded-lg px-5 font-semibold"
          href="/auth"
        >
          Sign in or create an account
        </Link>
      </section>
    );
  }

  return (
    <div className="content-enter mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 md:grid-cols-[16rem_minmax(0,42rem)] md:items-start md:justify-center">
      <ProfileSummary member={member} />
      <section aria-labelledby="feed-title" className="min-w-0 space-y-5">
        <h1 className="text-2xl font-semibold tracking-tight" id="feed-title">
          Your feed
        </h1>
        <PostComposer
          onPublish={posts.createPost}
          pending={posts.pendingAction === 'create'}
        />
        {posts.actionError && (
          <p
            className="border-destructive/30 bg-destructive/5 text-destructive rounded-lg border p-3 text-sm"
            role="alert"
          >
            {posts.actionError}
          </p>
        )}
        <FeedPosts feed={posts} memberId={member.id} />
      </section>
    </div>
  );
}
