import './globals.css';
import Script from 'next/script';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import MagneticCursor from '@/components/MagneticCursor';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LocalBusinessSchema from '@/components/seo/LocalBusinessSchema';
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/seo';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const baseUrl = SITE_URL;
const googleTagId = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID || 'GTM-MJFKPQWG';

export const metadata = {
  metadataBase: new URL(baseUrl),
  alternates: {
    canonical: '/',
    types: {
      'text/markdown': [
        { url: '/llms.txt', title: 'LLMs.txt' },
        { url: '/llms-full.txt', title: 'LLMs-Full.txt' },
      ],
    },
  },
  title: {
    template: '%s | Clay and Bricks',
    default: 'Clay and Bricks | Luxury Interior Designers & Architects — Bhubaneswar',
  },
  description:
    'Turnkey interior designers, modular kitchen specialists, and architects in Bhubaneswar. Bespoke 2/3 BHK flats, duplexes & luxury villas with German CNC factory millwork and a 10-year warranty.',
  keywords: [
    'interior designers in bhubaneswar',
    'best interior designer in bhubaneswar',
    'luxury interior design bhubaneswar',
    'modular kitchen in bhubaneswar',
    'duplex interior design bhubaneswar',
    'home interior designers in bhubaneswar',
    'architects in bhubaneswar',
    'commercial interior designer bhubaneswar',
    'Clay and Bricks',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Clay and Bricks | Luxury Interior Designers & Architects — Bhubaneswar',
    description:
      'Bhubaneswar turnkey interior design studio, German CNC modular kitchens, and villa architecture with a 10-year structural warranty.',
    url: baseUrl,
    siteName: 'Clay and Bricks',
    locale: 'en_IN',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Clay and Bricks | Luxury Interior Designers & Architects — Bhubaneswar',
    description:
      'Turnkey home interiors, modular kitchens & villa architecture in Bhubaneswar.',
    images: ['/hero-luxury-interior.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon.ico',
  },
  verification: {
    google: 'google1670fbf50bec096b',
  },
};

export const viewport = { themeColor: '#1a1917' };

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Script
          src={`https://www.googletagmanager.com/gtm.js?id=${googleTagId}`}
          strategy="afterInteractive"
        />
        <LocalBusinessSchema />
        <MagneticCursor />
        <Header />

        <SmoothScrollProvider>
          <main style={{ paddingTop: 0 }}>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
