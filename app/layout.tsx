import './globals.css';
import type { Metadata, Viewport } from 'next';
import { withBasePath } from '../lib/paths';

export const metadata: Metadata = { title: 'Our Love Story', applicationName: 'Our Love Story', manifest: withBasePath('/manifest.webmanifest'), icons: { icon: withBasePath('/icon.svg') }, robots: { index: false } };
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#ad4358' };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="lo"><body>{children}</body></html>;
}
