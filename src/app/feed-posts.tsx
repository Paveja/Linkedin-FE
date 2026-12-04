'use client';

import { ChevronLeft, ChevronRight, FileText, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import type { Post } from '@/lib/types';
import { DeletePostDialog } from './delete-post-dialog';
import { PostCard } from './post-card';
import { usePosts } from './use-posts';

type FeedState = ReturnType<typeof usePosts>;

export function FeedPosts({ feed, memberId }: { feed: FeedState; memberId: number }) {
  const [deletingPost, setDeletingPost] = useState<Post | null>(null);

  if (feed.status === 'error' && !feed.feed) {
    return (
      <div className="border-border bg-card rounded-xl border p-6 text-center">
        <p className="text-destructive" role="alert">
          {feed.error}
        </p>
        <button
          className="text-primary hover:bg-muted mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg px-3 font-medium"
          onClick={feed.retry}
          type="button"
        >
          <RefreshCw aria-hidden="true" size={16} />
          Try again
        </button>
      </div>
    );
  }

  if (feed.status === 'loading' && !feed.feed) {
    return (
      <div aria-label="Loading posts" className="space-y-4" role="status">
        <div className="bg-muted h-44 animate-pulse rounded-xl" />
        <div className="bg-muted h-36 animate-pulse rounded-xl" />
      </div>
    );
  }

  if (feed.feed?.items.length === 0) {
    return (
      <div className="border-border bg-card rounded-xl border border-dashed px-6 py-12 text-center">
        <FileText aria-hidden="true" className="text-muted-foreground mx-auto" size={28} />
        <h2 className="mt-3 text-lg font-semibold">Your feed is ready</h2>
        <p className="text-muted-foreground mt-1">
          There are no posts yet. Share an update to start the conversation.
        </p>
      </div>
    );
  }

  return (
    <>
      <div aria-busy={feed.status === 'loading'} className="space-y-4">
        {feed.error && (
          <p className="text-destructive text-sm" role="alert">
            {feed.error}
          </p>
        )}
        {feed.feed?.items.map((post) => (
          <PostCard
            isOwner={post.author.id === memberId}
            key={post.id}
            onRequestDelete={setDeletingPost}
            onSave={feed.updatePost}
            pending={feed.pendingAction === post.id}
            post={post}
          />
        ))}
        {feed.feed && feed.feed.pages > 1 && (
          <nav
            aria-label="Feed pages"
            className="border-border bg-card flex items-center justify-between rounded-xl border px-4 py-3"
          >
            <button
              className="hover:bg-muted focus-visible:outline-ring flex min-h-10 items-center gap-1 rounded-lg px-3 text-sm font-medium focus-visible:outline-2 disabled:opacity-50"
              disabled={feed.page <= 1 || feed.status === 'loading'}
              onClick={() => feed.changePage(feed.page - 1)}
              type="button"
            >
              <ChevronLeft aria-hidden="true" size={17} /> Previous
            </button>
            <span className="text-muted-foreground text-sm">
              Page {feed.page} of {feed.feed.pages}
            </span>
            <button
              className="hover:bg-muted focus-visible:outline-ring flex min-h-10 items-center gap-1 rounded-lg px-3 text-sm font-medium focus-visible:outline-2 disabled:opacity-50"
              disabled={feed.page >= feed.feed.pages || feed.status === 'loading'}
              onClick={() => feed.changePage(feed.page + 1)}
              type="button"
            >
              Next <ChevronRight aria-hidden="true" size={17} />
            </button>
          </nav>
        )}
      </div>
      <DeletePostDialog
        onCancel={() => setDeletingPost(null)}
        onConfirm={feed.removePost}
        post={deletingPost}
      />
    </>
  );
}
