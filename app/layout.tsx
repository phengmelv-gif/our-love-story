import './globals.css';
import { Anuphan, Mali, Trirong } from 'next/font/google';
const body = Anuphan({ subsets: ['thai', 'latin'], variable: '--body' });
const head = Trirong({ subsets: ['thai', 'latin'], weight: ['500', '700'], variable: '--head' });
const hand = Mali({ subsets: ['thai', 'latin'], weight: '400', variable: '--hand' });
export const metadata = { title: 'Our Love Story', robots: { index: false } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="th" className={`${body.variable} ${head.variable} ${hand.variable}`}><body>{children}</body></html>;
}
