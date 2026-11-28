import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/yt-video-downloader-website",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
