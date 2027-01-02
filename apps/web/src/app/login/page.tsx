'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import AuthCard from '@/components/AuthCard';
import { useAuth } from '@/components/AuthProvider';
import TextField from '@/components/TextField';

export default function LoginPage() {
  const { setUser } = useAuth();
  const router = useRouter();
  const [errors, setErrors] = useState<string[]>([]);
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page
    const input = Object.fromEntries(new FormData(event.currentTarget));
    setErrors([]);
    setSending(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: 'POST',
        credentials: 'include', // lets the browser save the login cookie
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });
      const data = await res.json();

      if (res.ok) {
        setUser(data);
        router.push('/');
      } else {
        // The API sends one message, or a list when several fields are wrong.
        setErrors([data.message].flat());
      }
    } catch {
      setErrors(['Could not reach the server. Please try again.']);
    } finally {
      setSending(false);
    }
  }

  return (
    <AuthCard title="Log in">
      {/* method="post" keeps the password out of the address bar if the form is sent before the page's code loads. */}
      <form method="post" onSubmit={handleSubmit} className="space-y-4">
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
          {sending ? 'Logging in...' : 'Log in'}
        </button>
      </form>
      <p className="mt-4 text-sm text-slate-400">
        No account?{' '}
        <Link href="/register" className="text-orange-500 hover:underline">
          Sign up
        </Link>
      </p>
    </AuthCard>
  );
}
