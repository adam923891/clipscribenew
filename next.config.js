/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['whop.com'],
  },
  async rewrites() {
    return [
      {
        source: '/:path(exp_.*)',
        destination: '/api/exp',
      },
    ]
  },
}

module.exports = nextConfig
