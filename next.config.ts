import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["*.trycloudflare.com", "owns-quality-trucks-sent.trycloudflare.com"]
};

export default nextConfig;
