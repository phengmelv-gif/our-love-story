import type { NextConfig } from 'next';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const basePath = isGitHubPages ? '/our-love-story' : '';

const nextConfig: NextConfig = {
  devIndicators: false,
  ...(isGitHubPages
    ? { output: 'export' as const, basePath, trailingSlash: true }
    : { output: 'standalone' as const }),
};

export default nextConfig;
