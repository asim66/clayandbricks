import './globals.css';
import Script from 'next/script';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import MagneticCursor from '@/components/MagneticCursor';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const cormorant = Cormorant_Garamond({
  subsets:  ['latin'],
  weight:   ['300', '400', '500', '600'],
  style:    ['normal', 'italic'],
  variable: '--font-cormorant',
  display:  'swap',
});

const dmSans = DM_Sans({
  subsets:  ['latin'],
  weight:   ['300', '400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display:  'swap',
});

import LocalBusinessSchema from '@/components/seo/LocalBusinessSchema';
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/seo';

const baseUrl = SITE_URL;
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-0XCTGSLV39';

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
    'Luxury interior designers, architects, and turnkey construction studio in Bhubaneswar, Odisha. Bespoke home interiors, modular kitchens, villas & duplexes with factory CNC millwork and a 10-year structural warranty.',
  keywords: [
    'interior designers in bhubaneswar',
    'luxury interior design bhubaneswar',
    'architects in bhubaneswar',
    'turnkey interior studio bhubaneswar',
    'home interior designers in bhubaneswar',
    'modular kitchen in bhubaneswar',
    'duplex interior design bhubaneswar',
    'villa construction bhubaneswar',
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
    title:       'Clay and Bricks | Luxury Interior Designers & Architects — Bhubaneswar',
    description: 'Odisha’s luxury interior design, architecture, and turnkey studio in Bhubaneswar. Bespoke home interiors, German CNC modular kitchens, and turnkey residences.',
    url:         baseUrl,
    siteName:    'Clay and Bricks',
    locale:      'en_IN',
    type:        'website',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card:        'summary_large_image',
    title:       'Clay and Bricks | Luxury Interior Designers & Architects — Bhubaneswar',
    description: 'Odisha’s luxury interior design, architecture & turnkey studio in Bhubaneswar.',
    images:      ['/hero-bg.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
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
          src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gaMeasurementId}');
          `}
        </Script>
        <LocalBusinessSchema />
        <MagneticCursor />
        <Header />

        <SmoothScrollProvider>
          <main style={{ paddingTop: 0 }}>
            {children}
          </main>

          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
