import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Süper Lig 2026/27 Simülasyon Oyunu',
  description: 'Takım seç, fikstür tahmini yap, güç eğrisiyle Süper Lig sezonunu simüle et ve sonuç tablosunu paylaş.',
  openGraph: {
    title: 'Süper Lig 2026/27 Simülasyon Oyunu',
    description: 'Fikstür tahminlerinden paylaşılabilir Süper Lig puan tablosu üret.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
