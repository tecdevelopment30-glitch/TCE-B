import './globals.css';
import type { Metadata } from 'next';
import { StoreProvider } from '@/components/StoreProvider';

export const metadata: Metadata = {
  title: 'TCE-B | Premium Everyday Essentials',
  description: 'TCE-B offers curated lifestyle essentials across clothing, electronics, home products, and beauty care.',
  keywords: ['TCE-B', 'ecommerce', 'shopping', 'electronics', 'beauty', 'home products'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
