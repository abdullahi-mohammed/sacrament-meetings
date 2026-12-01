import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.AUTH_URL ?? 'http://localhost:3000'
  ),
  title: {
    template: '%s | Oak Hills 2nd Ward',
    default: 'Sacrament Meeting Planner',
  },
  description:
    'Digital agenda and meeting bulletins for the Oak Hills 2nd Ward of The Church of Jesus Christ of Latter-day Saints.',
  openGraph: {
    title: 'Sacrament Meeting Planner | Oak Hills 2nd Ward',
    description:
      'View weekly sacrament meeting programs, hymns, speakers, and announcements for the Oak Hills 2nd Ward.',
    siteName: 'Oak Hills 2nd Ward Sacrament Meeting Planner',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 font-sans selection:bg-blue-600 selection:text-white">
        <Header />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
