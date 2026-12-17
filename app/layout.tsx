import './globals.css';
import type { Viewport } from 'next';

export const metadata = { title: 'Our Love Story', applicationName: 'Our Love Story', manifest: '/manifest.webmanifest', robots: { index: false } };
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#ad4358' };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="lo"><body>{children}</body></html>;
}
