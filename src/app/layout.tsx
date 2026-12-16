import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';

export const metadata: Metadata = {
  title: 'Kamalapriya Catering Service (KR Catering) | South Indian Catering in Puducherry',
  description:
    'Kamalapriya Catering Service (KR Catering) offers authentic South Indian banana leaf wedding feasts, reception live counters, birthday parties, corporate dining, and housewarming catering in Puducherry. Call 6374781841.',
  keywords: [
    'Kamalapriya Catering Service',
    'KR Catering',
    'Catering Services Puducherry',
    'Wedding Catering Pondicherry',
    'Banana Leaf Feast Puducherry',
    'Kathirkamam Catering',
    'South Indian Catering Pondicherry',
    'Best Caterers in Puducherry',
    'Vegetarian Catering Pondicherry',
    'Non Vegetarian Catering Pondicherry',
  ],
  authors: [{ name: 'Kamalapriya Catering Service' }],
  icons: {
    icon: '/images/Owner.jpeg',
    shortcut: '/images/Owner.jpeg',
    apple: '/images/Owner.jpeg',
  },
  openGraph: {
    title: 'Kamalapriya Catering Service (KR Catering) - Puducherry',
    description:
      'Authentic South Indian catering services for weddings, engagements, birthdays, housewarmings, and corporate events in Puducherry.',
    images: ['/images/banana-leaf-feast.jpg'],
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-white text-slate-900 font-sans antialiased selection:bg-emerald-200 selection:text-emerald-950 min-h-screen">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
