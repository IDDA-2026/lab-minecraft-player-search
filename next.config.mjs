/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'textures.minecraft.net',
      },
      {
        protocol: 'https',
        hostname: 'textures.minecraft.net',
      },
    ],
  },
};

export default nextConfig;
