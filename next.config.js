/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
  },
  swcMinify: true,
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  // Avoid path/manifest issues on Windows (e.g. paths with spaces)
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.infrastructureLogging = { level: 'error' };
    }
    return config;
  },
};

module.exports = nextConfig;


