import type {Metadata} from 'next';
import { Inter, Space_Grotesk, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'La Hidrosfera: El Agua y la Vida',
  description: 'Presentación interactiva sobre el agua, su ciclo, distribución y la calculadora de huella hídrica personal.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable} ${playfairDisplay.variable}`}>
      <body suppressHydrationWarning className="bg-[#F7F9FA] text-[#2C3E50] font-sans antialiased">{children}</body>
    </html>
  );
}
