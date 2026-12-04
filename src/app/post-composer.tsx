'use client';

import { Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';

type Props = {
  onPublish: (body: string) => Promise<boolean>;
  pending: boolean;
};

export function PostComposer({ onPublish, pending }: Props) {
  const [body, setBody] = useState('');
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!body.trim()) {
      setError('Write an update before publishing.');
      return;
    }
    setError('');
    if (await onPublish(body)) setBody('');
  }

  return (
    <form className="border-border bg-card rounded-xl border p-5 shadow-sm" onSubmit={submit}>
      <label className="mb-3 block text-lg font-semibold" htmlFor="new-post">
        Share an update
      </label>
      <textarea
        className="border-border bg-background placeholder:text-muted-foreground focus-visible:ring-ring min-h-28 w-full resize-y rounded-lg border p-3 text-base transition outline-none focus-visible:ring-2"
        id="new-post"
        maxLength={3000}
        onChange={(event) => setBody(event.target.value)}
        placeholder="What would you like to share?"
        value={body}
      />
      {error && (
        <p className="text-destructive mt-2 text-sm" role="alert">
          {error}
        </p>
      )}
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="text-muted-foreground text-sm">{body.length} / 3,000</span>
        <button
          className="bg-primary text-primary-foreground focus-visible:outline-ring flex min-h-11 items-center gap-2 rounded-lg px-4 font-semibold transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          disabled={pending || !body.trim()}
          type="submit"
        >
          <Send aria-hidden="true" size={17} />
          {pending ? 'Publishing…' : 'Publish'}
        </button>
      </div>
    </form>
  );
}
