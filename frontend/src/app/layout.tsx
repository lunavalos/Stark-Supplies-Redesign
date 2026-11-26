import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import ScrollRevealObserver from '@/components/ScrollRevealObserver';

const roboto = Roboto({
  weight: ['300', '400', '500', '700', '900'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto',
});

export const metadata: Metadata = {
  title: 'Stark Supplies | Soluciones Integrales para la Industria y el Comercio',
  description: 'Expertos en maquinados CNC de alta precisión, tornos computarizados, cocinas industriales y suministros especializados en Saltillo, Coahuila.',
  keywords: [
    'Stark Supplies',
    'Maquinados CNC Saltillo',
    'Tornos CNC',
    'Fresadoras CNC',
    'Cocinas Industriales',
    'Suministros Industriales',
    'Aceros Inoxidables',
    'Servicio Automotriz'
  ],
  icons: {
    icon: '/images/cropped-favicon-fox-192x192.webp',
    shortcut: '/images/cropped-favicon-fox-192x192.webp',
    apple: '/images/cropped-favicon-fox-192x192.webp',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning className={`${roboto.variable} scroll-smooth`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('bj-motion');}`,
          }}
        />
      </head>
      <body className="bg-[#070c14] text-slate-100 antialiased selection:bg-stark-gold selection:text-slate-950">
        <Preloader />
        <ScrollRevealObserver />
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
