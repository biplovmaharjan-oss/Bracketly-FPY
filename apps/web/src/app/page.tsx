async function getApiStatus(): Promise<string> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/health`, { cache: 'no-store' });
    const data = await res.json();
    return data.status === 'ok' ? 'API is running' : 'API returned an unexpected response';
  } catch {
    return 'API is not running yet';
  }
}

export default async function Home() {
  const status = await getApiStatus();
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-4 px-6">
      <h1 className="text-4xl font-bold">Bracketly</h1>
      <p className="text-slate-300">
        Tamper-evident standings for grassroots esports tournaments in Nepal.
      </p>
      <p className="text-sm text-slate-400">{status}</p>
    </main>
  );
}
