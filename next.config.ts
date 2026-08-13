import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  allowedDevOrigins: [
    '.space-z.ai',
    '.vercel.app',
  ],
};

export default nextConfig;
