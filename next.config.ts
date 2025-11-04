import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: process.env.NEXT_PUBLIC_IMAGES_ENDPOINT ?? "localhost:3000",
        port: '3000',
        pathname: '/'
      }
    ]
  }
};

export default nextConfig;
