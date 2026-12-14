import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import StructuredData from './structured-data';
import Tracking from './tracking';
import './globals.css';
import './sections.css';
import './refinements.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.wrkstream.com'),
  title: 'WRKSTREAM — Product + Venture Studio',
  description: 'WRKSTREAM is a product and venture studio building products, websites and connected systems for businesses ready to grow, plus our own ventures like HarborIQ.',
  // './' resolves to each page's own address
  alternates: { canonical: './' },
  openGraph: {
    title: 'WRKSTREAM — Product + Venture Studio',
    description: 'WRKSTREAM is a product and venture studio building products, websites and connected systems for businesses ready to grow, plus our own ventures like HarborIQ.',
    images: [{ url: '/og.jpg', width: 1731, height: 909, alt: 'WRKSTREAM — We build businesses.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WRKSTREAM — Product + Venture Studio',
    description: 'WRKSTREAM is a product and venture studio building products, websites and connected systems for businesses ready to grow, plus our own ventures like HarborIQ.',
    images: ['/og.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <StructuredData />
        <Tracking />
      </body>
    </html>
  );
}
