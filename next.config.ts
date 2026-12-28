import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    turbopackFileSystemCacheForDev: false,
    // Se também ocorrer durante o `next build`, adicione:
    turbopackFileSystemCacheForBuild: false,
  },
};

export default nextConfig;
