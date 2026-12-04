'use client';

import { LockKeyhole, Mail, UserRound } from 'lucide-react';

type AuthValues = { name: string; email: string; password: string };
type Props = {
  registering: boolean;
  values: AuthValues;
  errors: Record<string, string[]>;
  onChange: (field: keyof AuthValues, value: string) => void;
};

const inputClassName =
  'min-h-12 w-full rounded-lg border border-border bg-background pr-3 pl-10 text-base outline-none transition focus-visible:ring-2 focus-visible:ring-ring';

export function AuthFields({ registering, values, errors, onChange }: Props) {
  return (
    <>
      {registering && (
        <label className="grid gap-2 text-sm font-medium" htmlFor="name">
          Full name
          <span className="relative">
            <UserRound
              aria-hidden="true"
              className="text-muted-foreground absolute top-3 left-3"
              size={18}
            />
            <input
              aria-describedby={errors.name?.[0] ? 'name-error' : undefined}
              aria-invalid={Boolean(errors.name?.[0])}
              autoComplete="name"
              className={inputClassName}
              id="name"
              maxLength={80}
              onChange={(event) => onChange('name', event.target.value)}
              required
              value={values.name}
            />
          </span>
          {errors.name?.[0] && (
            <span className="text-destructive font-normal" id="name-error">
              {errors.name[0]}
            </span>
          )}
        </label>
      )}
      <label className="grid gap-2 text-sm font-medium" htmlFor="email">
        Email address
        <span className="relative">
          <Mail
            aria-hidden="true"
            className="text-muted-foreground absolute top-3 left-3"
            size={18}
          />
          <input
            aria-describedby={errors.email?.[0] ? 'email-error' : undefined}
            aria-invalid={Boolean(errors.email?.[0])}
            autoComplete="email"
            className={inputClassName}
            id="email"
            onChange={(event) => onChange('email', event.target.value)}
            required
            type="email"
            value={values.email}
          />
        </span>
        {errors.email?.[0] && (
          <span className="text-destructive font-normal" id="email-error">
            {errors.email[0]}
          </span>
        )}
      </label>
      <label className="grid gap-2 text-sm font-medium" htmlFor="password">
        Password
        <span className="relative">
          <LockKeyhole
            aria-hidden="true"
            className="text-muted-foreground absolute top-3 left-3"
            size={18}
          />
          <input
            aria-describedby={
              registering
                ? 'password-hint'
                : errors.password?.[0]
                  ? 'password-error'
                  : undefined
            }
            aria-invalid={Boolean(errors.password?.[0])}
            autoComplete={registering ? 'new-password' : 'current-password'}
            className={inputClassName}
            id="password"
            minLength={registering ? 10 : 1}
            onChange={(event) => onChange('password', event.target.value)}
            required
            type="password"
            value={values.password}
          />
        </span>
        {registering && (
          <span className="text-muted-foreground font-normal" id="password-hint">
            Use at least 10 characters.
          </span>
        )}
        {errors.password?.[0] && (
          <span className="text-destructive font-normal" id="password-error">
            {errors.password[0]}
          </span>
        )}
      </label>
    </>
  );
}
