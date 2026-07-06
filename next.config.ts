import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // set PAGES_BASE=/repo-name when exporting for GitHub Pages project sites
  basePath: process.env.PAGES_BASE || "",
};

export default nextConfig;
