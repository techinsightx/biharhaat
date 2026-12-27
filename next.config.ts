import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Production-safe config
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;