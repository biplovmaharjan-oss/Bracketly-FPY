import Link from 'next/link';
import AuthCard from '@/components/AuthCard';
import TextField from '@/components/TextField';

export default function RegisterPage() {
  return (
    <AuthCard title="Create an account">
      <form className="space-y-4">
        <TextField label="Display name" name="displayName" />
        <TextField label="Email" type="email" name="email" />
        <TextField label="Password" type="password" name="password" />
        <button type="button" className="w-full rounded-md bg-orange-500 py-2 font-medium hover:bg-orange-600">
          Sign up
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
