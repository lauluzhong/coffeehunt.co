/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        formats: ['image/avif', 'image/webp'],
        remotePatterns: [],
        unoptimized: true,
    },
    experimental: {},
};

export default nextConfig;
