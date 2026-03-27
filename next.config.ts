import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // @ts-ignore - Some TS versions don't have this key exposed yet
  allowedDevOrigins: ['127.0.0.1', 'localhost'],
};

export default nextConfig;
