import './globals.css';
import type { Metadata, Viewport } from 'next';
import { withBasePath } from '../lib/paths';

export const metadata: Metadata = {
  title: 'Our Love Story',
  description: 'ບັນທຶກຄວາມຊົງຈຳຂອງ Pheng ແລະ Viengngern',
  robots: { index: false },
  manifest: withBasePath('/manifest.webmanifest'),
  icons: {
    icon: [
      { url: withBasePath('/icon.svg'), type: 'image/svg+xml' },
      { url: withBasePath('/icon-192.png'), sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: withBasePath('/apple-touch-icon.png'), sizes: '180x180', type: 'image/png' }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Love Story',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#bd6474',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="lo"><body>{children}</body></html>;
}
