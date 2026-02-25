/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/revenue-dashboard',
  images: {
    unoptimized: true
  },
  trailingSlash: true
}

module.exports = nextConfig