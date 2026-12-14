import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/dros", destination: "/", permanent: false },
      { source: "/dros/:path*", destination: "/", permanent: false },
      { source: "/get-started", destination: "/contact", permanent: false },
      { source: "/shares", destination: "/investors", permanent: false },
    ];
  },
};

export default nextConfig;
