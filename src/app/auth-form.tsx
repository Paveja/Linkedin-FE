'use client';

import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { ApiRequestError, apiRequest } from '@/lib/api';
import { AuthFields } from './auth-fields';
import { useSession } from './session-provider';

type Mode = 'signin' | 'register';
type AuthValues = { name: string; email: string; password: string };

export function AuthForm() {
  const router = useRouter();
  const { refreshSession } = useSession();
  const [mode, setMode] = useState<Mode>('signin');
  const [values, setValues] = useState<AuthValues>({ name: '', email: '', password: '' });
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  function change(field: keyof AuthValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError('');
    setFieldErrors({});
    try {
      const endpoint = mode === 'signin' ? 'login' : 'register';
      const payload =
        mode === 'register' ? values : { email: values.email, password: values.password };
      await apiRequest(`/api/auth/${endpoint}`, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      await refreshSession();
      router.replace('/');
    } catch (requestError) {
      if (requestError instanceof ApiRequestError) {
        setError(requestError.message);
        setFieldErrors(requestError.fields ?? {});
      } else {
        setError('Could not sign in. Try again.');
      }
    } finally {
      setPending(false);
    }
  }

  const registering = mode === 'register';
  return (
    <section className="content-enter border-border bg-card mx-auto w-full max-w-md rounded-xl border p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-semibold tracking-tight text-balance">
        {registering ? 'Create your account' : 'Welcome back'}
      </h1>
      <p className="text-muted-foreground mt-2 text-pretty">
        {registering
          ? 'Set up your profile and start sharing professional updates.'
          : 'Sign in to continue to your professional network.'}
      </p>
      <form className="mt-6 space-y-4" noValidate onSubmit={submit}>
        <AuthFields
          errors={fieldErrors}
          onChange={change}
          registering={registering}
          values={values}
        />
        {error && (
          <p
            className="border-destructive/30 bg-destructive/5 text-destructive rounded-lg border p-3 text-sm"
            role="alert"
          >
            {error}
          </p>
        )}
        <button
          className="bg-primary text-primary-foreground focus-visible:outline-ring flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-4 text-base font-semibold transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          disabled={pending}
          type="submit"
        >
          {pending ? 'Please wait…' : registering ? 'Create account' : 'Sign in'}
          {!pending && <ArrowRight aria-hidden="true" size={18} />}
        </button>
      </form>
      <p className="text-muted-foreground mt-6 text-center text-sm">
        {registering ? 'Already have an account?' : 'New to the network?'}{' '}
        <button
          className="text-primary focus-visible:outline-ring min-h-11 rounded px-1 font-semibold underline-offset-4 hover:underline focus-visible:outline-2"
          onClick={() => {
            setMode(registering ? 'signin' : 'register');
            setError('');
            setFieldErrors({});
          }}
          type="button"
        >
          {registering ? 'Sign in' : 'Create an account'}
        </button>
      </p>
    </section>
  );
}
