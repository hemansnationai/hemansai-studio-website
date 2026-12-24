const hostnames = [
  'process.env.WORDPRESS_HOSTNAME',
  'hemansai.com']
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Every page is static, so export plain files to ./out for Cloudflare to serve
  output: 'export',
  images: {
    // Static exports have no server to run the Next.js image optimizer
    unoptimized: true,
    remotePatterns: hostnames.map(hostname => ({
        protocol: 'https',
        hostname
    }))
  }
}

export default nextConfig;
