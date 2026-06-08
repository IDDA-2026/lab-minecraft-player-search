/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "textures.minecraft.net",
      },
      {
        protocol: "https",
        hostname: "textures.minecraft.net",
      },
    ],
  },
};

export default nextConfig;
