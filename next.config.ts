import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 1. Enables Static Export (Mandatory for Firebase Free Plan)
  output: 'export',
  
  // 2. Disables Image Optimization API (Required for Static Export)
  images: {
    unoptimized: true,
  },
};

export default nextConfig;