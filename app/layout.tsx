import type { Metadata } from 'next';
import { Silkscreen } from 'next/font/google';
import './globals.css';
import { VisitBeacon } from '../components/VisitBeacon';

const silkscreen = Silkscreen({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-pixel',
});

export const metadata: Metadata = {
  title: 'Links — Thommy Xay',
  description: 'Find me everywhere.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={silkscreen.variable}>
        {children}
        <VisitBeacon />
      </body>
    </html>
  );
}
