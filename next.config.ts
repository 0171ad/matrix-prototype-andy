import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a phone on the same network load the dev bundle (and so hydrate) via
  // the Mac's LAN address, whichever private range the network hands out, or
  // its Bonjour name. Without this the page renders but no JS runs.
  allowedDevOrigins: ["10.*.*.*", "172.*.*.*", "192.168.*.*", "127.0.0.1", "*.local"],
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
