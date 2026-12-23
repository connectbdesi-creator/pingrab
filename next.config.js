/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.pinimg.com' },
      { protocol: 'https', hostname: '**.pinterest.com' }
    ]
  },
  // www serves the same pages as the bare domain, so Google crawls and even indexes both.
  // Send www to the bare domain. /api/ is left alone so a download started on an open
  // www page still works.
  async redirects() {
    return [
      {
        source: '/:path((?!api/).*)',
        has: [{ type: 'host', value: 'www.pingrab.click' }],
        destination: 'https://pingrab.click/:path',
        permanent: true
      }
    ];
  }
};

module.exports = nextConfig;
