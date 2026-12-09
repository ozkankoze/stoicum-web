import type { NextConfig } from 'next';

// Static export: the whole site is plain HTML/CSS/JS in `out/`, served by Cloudflare Pages (free plan, no server).
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true }, // images are pre-optimised WebP in /public
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
