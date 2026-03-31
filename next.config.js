/** @type {import('next').NextConfig} */
const nextConfig = {
  // Reduces Windows EPERM issues on `.next/trace` when dev/build overlap (OneDrive, antivirus).
  // Safe unless you rely on `output: 'standalone'` file tracing for deploy artifacts.
  outputFileTracing: false,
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


