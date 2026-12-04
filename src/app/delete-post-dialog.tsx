'use client';

import { useEffect, useRef, useState } from 'react';
import type { Post } from '@/lib/types';

type Props = {
  post: Post | null;
  onConfirm: (postId: number) => Promise<boolean>;
  onCancel: () => void;
};

export function DeletePostDialog({ post, onConfirm, onCancel }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (post && !dialog.open) dialog.showModal();
    if (!post && dialog.open) dialog.close();
  }, [post]);

  async function confirm() {
    if (!post) return;
    setPending(true);
    setError('');
    const removed = await onConfirm(post.id);
    setPending(false);
    if (removed) dialogRef.current?.close();
    else setError('The post could not be deleted. Try again.');
  }

  return (
    <dialog
      aria-labelledby="delete-post-title"
      className="border-border bg-card text-card-foreground backdrop:bg-foreground/40 w-[min(92vw,28rem)] rounded-xl border p-0 shadow-xl"
      onClose={onCancel}
      ref={dialogRef}
    >
      <div className="p-6">
        <h2 className="text-xl font-semibold" id="delete-post-title">
          Delete this post?
        </h2>
        <p className="text-muted-foreground mt-2">This action cannot be undone.</p>
        {error && (
          <p className="text-destructive mt-3 text-sm" role="alert">
            {error}
          </p>
        )}
        <div className="mt-6 flex justify-end gap-2">
          <button
            className="border-border hover:bg-muted focus-visible:outline-ring min-h-11 rounded-lg border px-4 font-medium focus-visible:outline-2"
            disabled={pending}
            onClick={() => dialogRef.current?.close()}
            type="button"
          >
            Cancel
          </button>
          <button
            className="bg-destructive text-destructive-foreground focus-visible:outline-destructive min-h-11 rounded-lg px-4 font-semibold hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
            disabled={pending}
            onClick={confirm}
            type="button"
          >
            {pending ? 'Deleting…' : 'Delete post'}
          </button>
        </div>
      </div>
    </dialog>
  );
}
