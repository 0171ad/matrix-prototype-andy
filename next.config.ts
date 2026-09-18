import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Team portraits, investment logos and office photography still live on the
    // Webflow CDN behind matrix.vc.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.prod.website-files.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
