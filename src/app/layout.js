import './globals.css';
import Providers from './providers';

export const metadata = {
  metadataBase: new URL('https://www.aiathena.wtf'),
  title: 'Athena Ai — Decentralized Swap Optimization',
  description: 'Athena is a decentralized swap optimization protocol on BNB Chain. Find the best swap routes across PancakeSwap, SushiSwap, and more.',
  icons: {
    icon: '/agent.png',
    apple: '/agent.png',
  },
  openGraph: {
    title: 'Athena Ai — Decentralized Swap Optimization',
    description: 'Intelligent swap routing across BNB Chain DEXs for optimal trade execution.',
    url: 'https://www.aiathena.wtf',
    siteName: 'Athena Ai',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Athena Ai',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Athena Ai — Decentralized Swap Optimization',
    description: 'Intelligent swap routing across BNB Chain DEXs for optimal trade execution.',
    images: ['/og.png'],
    creator: '@athena_protocol',
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Athena Ai',
    description: 'Athena is a decentralized swap optimization protocol on BNB Chain.',
    url: 'https://www.aiathena.wtf',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://www.aiathena.wtf/?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
