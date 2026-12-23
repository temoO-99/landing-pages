import type { NextConfig } from "next";

// Static export. BASE_PATH lets every site live under one address in the combined build.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.BASE_PATH ?? "",
  images: { unoptimized: true },
};

export default nextConfig;
