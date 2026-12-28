import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    // Remova esta linha ou mude para true:
    turbopackFileSystemCacheForDev: true,
  },
}

export default nextConfig
