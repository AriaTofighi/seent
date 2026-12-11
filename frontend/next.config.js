/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: __dirname },
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "seent.s3.amazonaws.com" },
      { protocol: "https", hostname: "seent.s3.us-west-1.amazonaws.com" },
    ],
  },
};

module.exports = nextConfig;
