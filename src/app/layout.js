import './globals.css';
import Providers from './providers';

export const metadata = {
  title: 'Athena Protocol — Decentralized Swap Optimization',
  description:
    'Athena is a decentralized swap optimization protocol on BNB Chain. Find the best swap routes across PancakeSwap, SushiSwap, and more.',
  openGraph: {
    title: 'Athena Protocol — Decentralized Swap Optimization',
    description:
      'Intelligent swap routing across BNB Chain DEXs for optimal trade execution.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
