import Link from 'next/link';

async function getApiStatus(): Promise<boolean> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/health`, { cache: 'no-store' });
    const data = await res.json();
    return data.status === 'ok';
  } catch {
    return false;
  }
}

const steps = [
  { title: 'Both teams report', text: 'After each match, both teams submit the result with a screenshot.' },
  { title: 'Results are compared', text: 'Matching reports are accepted. Mismatches go to the organizer.' },
  { title: 'Anyone can verify', text: 'Every result is stored in a tamper-evident log anyone can check.' },
];

export default async function Home() {
  const apiOnline = await getApiStatus();

  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="space-y-6 py-12 text-center">
        <h1 className="text-5xl font-bold tracking-tight">
          Tournament results you can <span className="text-orange-500">trust</span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-slate-400">
          Bracketly helps grassroots esports tournaments in Nepal collect results, build standings and
          prove that no score was secretly changed.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/tournaments" className="rounded-md bg-orange-500 px-5 py-3 font-medium hover:bg-orange-600">
            Browse tournaments
          </Link>
          <Link href="/verify" className="rounded-md border border-slate-700 px-5 py-3 font-medium hover:bg-slate-900">
            Verify a result
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section>
        <h2 className="mb-6 text-2xl font-semibold">How it works</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.title} className="rounded-lg border border-slate-800 bg-slate-900 p-6">
              <div className="mb-3 text-sm font-semibold text-orange-500">Step {i + 1}</div>
              <h3 className="mb-2 font-semibold">{step.title}</h3>
              <p className="text-sm text-slate-400">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* API status (useful while developing) */}
      <p className="text-center text-xs text-slate-500">
        API status: {apiOnline ? '🟢 online' : '🔴 offline'}
      </p>
    </div>
  );
}
