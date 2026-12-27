import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export so the entire site deploys cleanly to Cloudflare Pages (`out/`)
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
