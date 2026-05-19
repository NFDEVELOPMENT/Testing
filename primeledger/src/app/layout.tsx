import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PrimeLedger — Real Assets. Verifiable Ownership.',
  description:
    'PrimeLedger converts real-world assets into regulated, on-chain instruments built for institutions that cannot afford uncertainty.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
