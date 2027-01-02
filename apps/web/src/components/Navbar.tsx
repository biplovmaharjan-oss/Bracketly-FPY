'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from './AuthProvider';

const links = [
  { href: '/tournaments', label: 'Tournaments' },
  { href: '/verify', label: 'Verify' },
];

// Top bar shown on every page.
export default function Navbar() {
  const { user, setUser } = useAuth();
  const router = useRouter();

  async function logOut() {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      });
      if (!res.ok) throw new Error();
      setUser(null);
      router.push('/');
    } catch {
      // Still logged in, because only the API can delete the cookie.
      alert('Could not log out. Please try again.');
    }
  }

  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Bracket<span className="text-orange-500">ly</span>
        </Link>

        <div className="flex items-center gap-6 text-sm">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-slate-300 hover:text-white">
              {link.label}
            </Link>
          ))}
          {user && (
            <>
              <span>
                {user.displayName} <span className="text-xs text-orange-500">{user.role}</span>
              </span>
              <button type="button" onClick={logOut} className="text-slate-300 hover:text-white">
                Log out
              </button>
            </>
          )}
          {user === null && (
            <>
              <Link href="/login" className="text-slate-300 hover:text-white">
                Log in
              </Link>
              <Link
                href="/register"
                className="rounded-md bg-orange-500 px-4 py-2 font-medium text-white hover:bg-orange-600"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
