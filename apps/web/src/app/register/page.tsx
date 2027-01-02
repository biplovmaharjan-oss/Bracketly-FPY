'use client';

import Link from 'next/link';
import { useState } from 'react';
import AuthCard from '@/components/AuthCard';
import TextField from '@/components/TextField';

export default function RegisterPage() {
  const [errors, setErrors] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page
    const input = Object.fromEntries(new FormData(event.currentTarget));
    setErrors([]);
    setSending(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      if (res.ok) {
        setDone(true);
      } else {
        // The API sends one message, or a list when several fields are wrong.
        const { message } = await res.json();
        setErrors([message].flat());
      }
    } catch {
      setErrors(['Could not reach the server. Please try again.']);
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <AuthCard title="Account created">
        <p role="status" className="text-sm text-slate-400">
          Your account is ready.{' '}
          <Link href="/login" className="text-orange-500 hover:underline">
            Log in
          </Link>
        </p>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Create an account">
      {/* method="post" keeps the password out of the address bar if the form is sent before the page's code loads. */}
      <form method="post" onSubmit={handleSubmit} className="space-y-4">
        <TextField label="Display name" name="displayName" />
        <TextField label="Email" type="email" name="email" />
        <TextField label="Password" type="password" name="password" />
        {errors.length > 0 && (
          <ul role="alert" className="space-y-1 text-sm text-red-400">
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        )}
        <button
          type="submit"
          disabled={sending}
          className="w-full rounded-md bg-orange-500 py-2 font-medium hover:bg-orange-600 disabled:opacity-50"
        >
          {sending ? 'Signing up...' : 'Sign up'}
        </button>
      </form>
      <p className="mt-4 text-sm text-slate-400">
        Already have an account?{' '}
        <Link href="/login" className="text-orange-500 hover:underline">
          Log in
        </Link>
      </p>
    </AuthCard>
  );
}
