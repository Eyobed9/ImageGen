import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'x-vercel-exclude',
            value: 'true',
          },
        ],
      },
    ];
  },
  reactStrictMode: true,
};

export default nextConfig;
