// Labelled input used in forms.
export default function TextField({ label, type = 'text', name }: { label: string; type?: string; name: string }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm text-slate-300">{label}</span>
      <input
        type={type}
        name={name}
        className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-orange-500"
      />
    </label>
  );
}
