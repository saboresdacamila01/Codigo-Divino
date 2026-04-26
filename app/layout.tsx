import type {Metadata} from 'next';
import { Montserrat, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'Código Divino - Guía Bíblica Visual',
  description: 'Comprende la Biblia de principio a fin con claridad, profundidad y poder espiritual.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} ${playfair.variable}`}>
      <body suppressHydrationWarning className="font-sans antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
