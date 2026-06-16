import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Studio Pro',
  description: 'AI Studio Pro is a premium AI image and video SaaS platform.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
