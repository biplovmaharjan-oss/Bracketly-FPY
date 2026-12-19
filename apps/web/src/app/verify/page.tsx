import PageHeader from '@/components/PageHeader';

export default function VerifyPage() {
  return (
    <>
      <PageHeader
        title="Verify results"
        description="Check that a tournament's results have not been changed after they were recorded."
      />
      <form className="flex max-w-xl gap-3">
        <input
          type="text"
          placeholder="Enter a tournament or match ID"
          className="flex-1 rounded-md border border-slate-700 bg-slate-900 px-4 py-2 outline-none focus:border-orange-500"
        />
        <button type="button" className="rounded-md bg-orange-500 px-5 py-2 font-medium hover:bg-orange-600">
          Verify
        </button>
      </form>
    </>
  );
}
