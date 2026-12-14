import './globals.css';
export const metadata = { title: 'Our Love Story', robots: { index: false } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="lo"><body>{children}</body></html>;
}
