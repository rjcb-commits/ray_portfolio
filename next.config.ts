import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Static site for Cloudflare (Workers static assets): no server needed.
  output: 'export',
  trailingSlash: false,
  images: { unoptimized: true },
}

export default nextConfig
