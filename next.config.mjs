/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: { inlineCss: true, viewTransition: true, optimizePackageImports: ['@phosphor-icons/react', 'radix-ui'] },
  async redirects() {
    return [
      { source: '/careers', destination: '/work-with-us', permanent: true },
      { source: '/careers/:id', destination: '/work-with-us', permanent: true },
      // The cancellation policy links to this older address.
      { source: '/terms-and-conditions', destination: '/terms-of-service', permanent: true },
    ];
  },
};

export default nextConfig;
