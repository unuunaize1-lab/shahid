import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import { invitation } from '@/config/invitation';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
  title: invitation.meta.title,
  description: invitation.meta.description,
  keywords: ['House Warming', 'Ceremony', 'HiLITE Residency', 'Calicut', 'Digital Invitation', 'Kerala'],
  openGraph: {
    title: invitation.meta.title,
    description: invitation.meta.description,
    type: 'website',
    images: invitation.meta.ogImage ? [{ url: invitation.meta.ogImage }] : [],
  },
  twitter: {
    card: 'summary_large_image',
    title: invitation.meta.title,
    description: invitation.meta.description,
  },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#171717',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
