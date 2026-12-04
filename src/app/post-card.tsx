'use client';

import { Check, Pencil, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import type { Post } from '@/lib/types';

type Props = {
  post: Post;
  isOwner: boolean;
  pending: boolean;
  onSave: (postId: number, body: string) => Promise<boolean>;
  onRequestDelete: (post: Post) => void;
};

export function PostCard({ post, isOwner, pending, onSave, onRequestDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [body, setBody] = useState(post.body);
  const publishedAt = new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC',
  }).format(new Date(post.createdAt));

  async function save() {
    if (await onSave(post.id, body)) setEditing(false);
  }

  return (
    <article
      className="border-border bg-card rounded-xl border p-5 shadow-sm"
      aria-labelledby={`post-${post.id}-author`}
    >
      <header className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate font-semibold" id={`post-${post.id}-author`}>
            {post.author.name}
          </h3>
          {post.author.headline && (
            <p className="text-muted-foreground mt-0.5 truncate text-sm">
              {post.author.headline}
            </p>
          )}
          <time
            className="text-muted-foreground mt-1 block text-xs"
            dateTime={new Date(post.createdAt).toISOString()}
          >
            {publishedAt}
            {post.updatedAt > post.createdAt && ' · Edited'}
          </time>
        </div>
        {isOwner && !editing && (
          <div className="flex shrink-0 gap-1">
            <button
              aria-label="Edit post"
              className="text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-ring flex size-10 items-center justify-center rounded-lg transition focus-visible:outline-2"
              onClick={() => setEditing(true)}
              type="button"
            >
              <Pencil aria-hidden="true" size={17} />
            </button>
            <button
              aria-label="Delete post"
              className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive focus-visible:outline-ring flex size-10 items-center justify-center rounded-lg transition focus-visible:outline-2"
              onClick={() => onRequestDelete(post)}
              type="button"
            >
              <Trash2 aria-hidden="true" size={17} />
            </button>
          </div>
        )}
      </header>
      {editing ? (
        <div className="mt-4 space-y-3">
          <label className="sr-only" htmlFor={`post-${post.id}-body`}>
            Edit your post
          </label>
          <textarea
            className="border-border bg-background focus-visible:ring-ring min-h-28 w-full resize-y rounded-lg border p-3 text-base outline-none focus-visible:ring-2"
            id={`post-${post.id}-body`}
            maxLength={3000}
            onChange={(event) => setBody(event.target.value)}
            value={body}
          />
          <div className="flex justify-end gap-2">
            <button
              className="text-muted-foreground hover:bg-muted focus-visible:outline-ring flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm focus-visible:outline-2"
              onClick={() => {
                setBody(post.body);
                setEditing(false);
              }}
              type="button"
            >
              <X aria-hidden="true" size={16} /> Cancel
            </button>
            <button
              className="bg-primary text-primary-foreground flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium disabled:opacity-60"
              disabled={pending || !body.trim()}
              onClick={save}
              type="button"
            >
              <Check aria-hidden="true" size={16} /> {pending ? 'Saving…' : 'Save'}
            </button>
          </div>
        </div>
      ) : (
        <p className="mt-4 text-[0.9375rem] leading-7 break-words whitespace-pre-wrap">
          {post.body}
        </p>
      )}
    </article>
  );
}
