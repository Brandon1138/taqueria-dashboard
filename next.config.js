/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'transparenttextures.com',
        pathname: '/patterns/**'
      }
    ]
  }
};

module.exports = nextConfig;

