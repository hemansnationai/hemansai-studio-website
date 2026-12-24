/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Every page is static, so export plain files to ./out for Cloudflare to serve.
  // Redirects are in public/_redirects, and /api is in worker/index.ts.
  output: 'export',
  images: {
    // No server to resize pictures, so the sizes are made ahead of time by scripts/images.mjs.
    loader: 'custom',
    loaderFile: './lib/image-loader.ts',
    deviceSizes: [640, 960, 1600],
    imageSizes: [320],
  },
  experimental: { inlineCss: true, optimizePackageImports: ['@phosphor-icons/react', 'radix-ui'] },
};

export default nextConfig;
