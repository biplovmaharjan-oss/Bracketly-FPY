import type { Metadata } from 'next';
import AuthProvider from '@/components/AuthProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Bracketly',
  description: 'Tamper-evident standings for grassroots esports tournaments in Nepal',
};

// Shared layout: navbar on top, page in the middle, footer at the bottom.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-950 text-slate-100 antialiased">
        <AuthProvider>
          <Navbar />
          <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">{children}</main>
        </AuthProvider>
        <Footer />
      </body>
    </html>
  );
}
