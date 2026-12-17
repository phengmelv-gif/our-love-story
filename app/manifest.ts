import type { MetadataRoute } from 'next';
import { withBasePath } from '../lib/paths';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Our Love Story · Pheng & Viengngern',
    short_name: 'Love Story',
    description: 'ບັນທຶກຄວາມຊົງຈຳຂອງ Pheng ແລະ Viengngern',
    start_url: withBasePath('/'),
    scope: withBasePath('/'),
    display: 'standalone',
    background_color: '#fffaf3',
    theme_color: '#bd6474',
    categories: ['lifestyle'],
    icons: [
      { src: withBasePath('/icon-192.png'), sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: withBasePath('/icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: withBasePath('/icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
