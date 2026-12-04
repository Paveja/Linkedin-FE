import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { NetworkHeader } from './network-header';
import { SessionProvider } from './session-provider';
import './globals.css';

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Professional Network',
  description: 'A place to share professional updates and keep your profile current.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full">
        <SessionProvider>
          <a
            className="bg-card text-foreground focus-visible:outline-ring sr-only z-50 rounded-lg px-4 py-3 focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus-visible:outline-2"
            href="#main"
          >
            Skip to content
          </a>
          <NetworkHeader />
          <main id="main">{children}</main>
        </SessionProvider>
      </body>
    </html>
  );
}
