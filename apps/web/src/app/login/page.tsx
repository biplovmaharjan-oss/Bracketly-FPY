import Link from 'next/link';
import AuthCard from '@/components/AuthCard';
import TextField from '@/components/TextField';

export default function LoginPage() {
  return (
    <AuthCard title="Log in">
      <form className="space-y-4">
        <TextField label="Email" type="email" name="email" />
        <TextField label="Password" type="password" name="password" />
        <button type="button" className="w-full rounded-md bg-orange-500 py-2 font-medium hover:bg-orange-600">
          Log in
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
