import type { MetadataRoute } from 'next';
import { withBasePath } from '../lib/paths';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Our Love Story',
    short_name: 'Our Story',
    description: 'ບັນທຶກຄວາມຊົງຈຳຂອງ Pheng ແລະ Viengngern',
    start_url: withBasePath('/'),
    scope: withBasePath('/'),
    display: 'standalone',
    background_color: '#fff9f2',
    theme_color: '#ad4358',
    icons: [{ src: withBasePath('/icon.svg'), sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
  };
}
