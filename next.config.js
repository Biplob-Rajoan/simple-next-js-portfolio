/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
    ],
  },
  experimental: {
    serverComponentsExternalPackages: ['mongoose'],
  },
  async rewrites() {
    return [
      { source: '/about', destination: '/public-pages/about' },
      { source: '/projects', destination: '/public-pages/projects' },
      { source: '/projects/:slug', destination: '/public-pages/projects/:slug' },
      { source: '/skills', destination: '/public-pages/skills' },
      { source: '/services', destination: '/public-pages/services' },
      { source: '/blog', destination: '/public-pages/blog' },
      { source: '/blog/:slug', destination: '/public-pages/blog/:slug' },
      { source: '/contact', destination: '/public-pages/contact' },
    ]
  },
}

module.exports = nextConfig
