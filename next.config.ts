import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.thessk.in" }],
        destination: "https://thessk.in/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
