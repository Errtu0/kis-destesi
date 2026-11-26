import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/kis-destesi",
  assetPrefix: "/kis-destesi/",
  images: {
    unoptimized: true,
  },
  transpilePackages: ["@repo/ui"],
};

export default nextConfig;
