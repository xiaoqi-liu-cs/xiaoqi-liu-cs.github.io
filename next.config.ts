import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  devIndicators: false,
};

// Expose basePath to components so that files in public/ resolve under it
nextConfig.env = { NEXT_PUBLIC_BASE_PATH: nextConfig.basePath ?? '' };

export default nextConfig;
