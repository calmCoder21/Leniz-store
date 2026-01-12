import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com', // Example hostname
        // port: '', // Optional port
        // pathname: '/my/account/**', // Optional pathname restrictions
      },
    ],
  },
};


export default nextConfig;
