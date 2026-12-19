// Bottom bar shown on every page.
export default function Footer() {
  return (
    <footer className="border-t border-slate-800">
      <div className="mx-auto max-w-6xl px-6 py-6 text-sm text-slate-500">
        © {new Date().getFullYear()} Bracketly · Final Year Project by Biplov Maharjan
      </div>
    </footer>
  );
}
