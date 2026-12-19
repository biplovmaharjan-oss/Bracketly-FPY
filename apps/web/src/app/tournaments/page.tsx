import PageHeader from '@/components/PageHeader';

export default function TournamentsPage() {
  return (
    <>
      <PageHeader title="Tournaments" description="Find a tournament to follow or join." />
      <div className="rounded-lg border border-dashed border-slate-700 p-12 text-center text-slate-500">
        No tournaments yet.
      </div>
    </>
  );
}
