import './global.css';
import { Inter } from 'next/font/google';
import { Provider } from '@/components/shared/provider';
import { KeyboardShortcutsProvider } from '@/components/shared/KeyboardShortcutsProvider';
import type { Metadata } from 'next';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://docs.michaelmail.invalid'),
  title: {
    template: '%s | Sidago Mail Docs',
    default: 'Sidago Mail Documentation',
  },
  description: 'Guides and API reference for Sidago Mail: email warmup, cold outreach, and CRM.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>
          <KeyboardShortcutsProvider>
            {children}
          </KeyboardShortcutsProvider>
        </Provider>
      </body>
    </html>
  );
}
