import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  poweredByHeader: false,
  outputFileTracingRoot: process.cwd(),
  experimental: { serverActions: { bodySizeLimit: "5mb" } },
};
export default nextConfig;
