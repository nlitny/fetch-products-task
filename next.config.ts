import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["cdn.dummyjson.com"],
    qualities: [75, 90, 100],
  },
};

export default nextConfig;
