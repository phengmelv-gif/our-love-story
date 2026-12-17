import type { NextConfig } from 'next';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const basePath = isGitHubPages ? '/our-love-story' : '';

const nextConfig: NextConfig = {
  devIndicators: false,
<<<<<<< HEAD
  output: 'standalone',
=======
  ...(isGitHubPages ? { output: 'export', basePath, trailingSlash: true } : {}),
>>>>>>> 8409b34886a1c0e970c04054bddc0e2b276ae5ad
};

export default nextConfig;
