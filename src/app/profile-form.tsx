'use client';

import { Save } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { ApiRequestError, apiRequest } from '@/lib/api';
import type { Member } from '@/lib/types';
import { ProfileTextField } from './profile-text-field';
import { useSession } from './session-provider';

type ProfileFields = Pick<Member, 'name' | 'headline' | 'location' | 'about'>;

export function ProfileForm({ member }: { member: Member }) {
  const { updateMember } = useSession();
  const [values, setValues] = useState<ProfileFields>({
    name: member.name,
    headline: member.headline,
    location: member.location,
    about: member.about,
  });
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [saved, setSaved] = useState(false);

  function change(field: keyof ProfileFields, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setSaved(false);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError('');
    setFieldErrors({});
    try {
      const result = await apiRequest<{ profile: ProfileFields }>('/api/profile', {
        method: 'PUT',
        body: JSON.stringify(values),
      });
      updateMember({ ...member, ...result.profile });
      setValues(result.profile);
      setSaved(true);
    } catch (requestError) {
      if (requestError instanceof ApiRequestError) {
        setError(requestError.message);
        setFieldErrors(requestError.fields ?? {});
      } else {
        setError('Could not save your profile. Try again.');
      }
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      className="border-border bg-card space-y-6 rounded-xl border p-5 shadow-sm sm:p-8"
      onSubmit={submit}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <ProfileTextField
          autoComplete="name"
          error={fieldErrors.name?.[0]}
          id="profile-name"
          label="Full name"
          maxLength={80}
          onChange={(value) => change('name', value)}
          required
          value={values.name}
        />
        <ProfileTextField
          error={fieldErrors.headline?.[0]}
          id="profile-headline"
          label="Professional headline"
          maxLength={120}
          onChange={(value) => change('headline', value)}
          value={values.headline}
        />
        <ProfileTextField
          autoComplete="address-level2"
          className="grid gap-2 text-sm font-medium sm:col-span-2"
          error={fieldErrors.location?.[0]}
          id="profile-location"
          label="Location"
          maxLength={120}
          onChange={(value) => change('location', value)}
          value={values.location}
        />
        <label
          className="grid gap-2 text-sm font-medium sm:col-span-2"
          htmlFor="profile-about"
        >
          About
          <textarea
            aria-describedby={fieldErrors.about?.[0] ? 'profile-about-error' : undefined}
            aria-invalid={Boolean(fieldErrors.about?.[0])}
            className="border-border bg-background focus-visible:ring-ring min-h-36 resize-y rounded-lg border px-3 py-3 text-base transition outline-none focus-visible:ring-2"
            id="profile-about"
            maxLength={1200}
            onChange={(event) => change('about', event.target.value)}
            rows={5}
            value={values.about}
          />
          <span className="text-muted-foreground font-normal">
            {values.about.length} of 1,200 characters
          </span>
          {fieldErrors.about?.[0] && (
            <span className="text-destructive font-normal" id="profile-about-error">
              {fieldErrors.about[0]}
            </span>
          )}
        </label>
      </div>
      {error && (
        <p
          className="border-destructive/30 bg-destructive/5 text-destructive rounded-lg border p-3 text-sm"
          role="alert"
        >
          {error}
        </p>
      )}
      {saved && (
        <p className="text-success text-sm font-medium" role="status">
          Profile saved.
        </p>
      )}
      <div className="flex justify-end">
        <button
          className="bg-primary text-primary-foreground focus-visible:outline-ring flex min-h-12 items-center gap-2 rounded-lg px-5 font-semibold transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          disabled={pending}
          type="submit"
        >
          <Save aria-hidden="true" size={18} />
          {pending ? 'Saving…' : 'Save profile'}
        </button>
      </div>
    </form>
  );
}
