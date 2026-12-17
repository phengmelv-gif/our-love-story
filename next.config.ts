import type { NextConfig } from 'next';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const basePath = isGitHubPages ? '/our-love-story' : '';

const nextConfig: NextConfig = {
  devIndicators: false,
  ...(isGitHubPages ? { output: 'export', basePath, trailingSlash: true } : {}),
};

export default nextConfig;
