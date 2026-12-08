import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [{ source: '/privacy', destination: '/privacy-policy', permanent: true }];
  },
  images: {
    unoptimized: true,
  },
  turbopack: {
    root,
  },
  outputFileTracingRoot: root,
};

export default nextConfig;
