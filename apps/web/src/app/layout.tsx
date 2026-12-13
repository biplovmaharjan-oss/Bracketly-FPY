import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Bracketly',
  description: 'Tamper-evident standings for grassroots esports tournaments in Nepal',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">{children}</body>
    </html>
  );
}
