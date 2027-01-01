import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import ConsentBanner from '@/components/ConsentBanner';

const GA_ID = 'G-0Y57PR6JMP';
const SITE_URL = 'https://pingrab.click';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'PinGrab — Free Pinterest Downloader Online | Images, Videos & GIFs HD',
    template: '%s | PinGrab'
  },
  description:
    'Free Pinterest downloader online. Save Pinterest images, videos, GIFs and idea pins with no login and no watermark. Works on iPhone, Android and desktop.',
  authors: [{ name: 'PinGrab' }],
  openGraph: {
    type: 'website',
    siteName: 'PinGrab',
    title: 'PinGrab — Free Pinterest Downloader',
    description: 'Download Pinterest images, videos and GIFs in HD. Free, no login, no watermark.',
    url: SITE_URL,
    locale: 'en_US',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'PinGrab — Free Pinterest Downloader'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PinGrab — Free Pinterest Downloader',
    description: 'Download Pinterest images, videos and GIFs in HD. Free, no login.',
    images: ['/opengraph-image']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  alternates: {
    canonical: SITE_URL
  },
  verification: {
    yandex: 'b8ebdd72d4d4dbf1'
  }
};

export const viewport: Viewport = {
  themeColor: '#e60023',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // One connected graph: the site, its publisher and the web app itself.
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#org`,
        name: 'PinGrab',
        url: SITE_URL,
        logo: `${SITE_URL}/android-chrome-512x512.png`,
        email: 'hello@pingrab.click',
        sameAs: ['https://github.com/connectbdesi-creator/pingrab']
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'PinGrab',
        alternateName: 'pingrab.click',
        description: 'Free Pinterest downloader for videos, images and GIFs.',
        publisher: { '@id': `${SITE_URL}/#org` },
        inLanguage: 'en'
      },
      {
        '@type': 'WebApplication',
        '@id': `${SITE_URL}/#webapp`,
        name: 'PinGrab Pinterest Downloader',
        url: SITE_URL,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Any (web browser)',
        browserRequirements: 'Requires JavaScript',
        description:
          'Free online tool that downloads public Pinterest videos (MP4), images (JPG, PNG, WebP), GIFs and idea pins from a pin link. No login and no watermark.',
        isAccessibleForFree: true,
        publisher: { '@id': `${SITE_URL}/#org` },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        featureList: [
          'Download Pinterest videos as MP4 with sound',
          'Download Pinterest images at the largest size available',
          'Download Pinterest GIFs and looping videos',
          'Idea pin (multi-page) support',
          'pin.it short link support',
          'No login, no watermark'
        ]
      }
    ]
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://i.pinimg.com" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50">
        {children}
        <ConsentBanner />
        <Script id="consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
              region: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'],
              wait_for_update: 500
            });
            gtag('consent', 'default', {
              analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
            });
          `}
        </Script>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
