import type { Metadata } from 'next';
import {
  Syne,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';
import { CollectionProvider } from '@/lib/collection-context';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { WatercolorCanvasBackdrop } from '@/components/WatercolorCanvasBackdrop';
import { MagneticCursor } from '@/components/MagneticCursor';
import { PreloaderCurtain } from '@/components/PreloaderCurtain';
import { SiteHeader } from '@/components/SiteHeader';
import { CollectionDrawer } from '@/components/CollectionDrawer';

const syne = Syne({
  variable: '--font-syne',
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
});

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: 'ARS NOVA — Galeria Aquarela de Arte & Inovação',
  description:
    'Exposição interativa em tons claros e aquarela sobre quadros artísticos, modelagem 3D, video games, música, animes, filmes, séries, livros e arte generativa.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${syne.variable} ${cormorant.variable} ${jakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full text-[#1A1715] selection:bg-[#D94E28] selection:text-[#FAF6EE]"
      >
        <CollectionProvider>
          <SmoothScrollProvider>
            <WatercolorCanvasBackdrop />
            <MagneticCursor />
            <PreloaderCurtain />
            <SiteHeader />
            <CollectionDrawer />
            {children}
          </SmoothScrollProvider>
        </CollectionProvider>
      </body>
    </html>
  );
}
