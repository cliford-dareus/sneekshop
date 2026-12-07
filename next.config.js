/** @type {import('next').NextConfig} */
const nextConfig = {}

module.exports = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**utfs.io",
      },
    ],
  },
};
