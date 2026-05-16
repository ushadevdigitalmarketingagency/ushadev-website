import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'USHADEV | Digital Marketing & Technology',
  description: 'ushadev helps businesses scale through powerful digital strategies, modern technology, AI-driven automation, and creative execution.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body suppressHydrationWarning className="font-sans text-brand-blue antialiased selection:bg-electric-blue selection:text-white">
        <div className="noise-overlay pointer-events-none" />
        <div className="mesh-bg pointer-events-none" />
        {children}
      </body>
    </html>
  );
}
