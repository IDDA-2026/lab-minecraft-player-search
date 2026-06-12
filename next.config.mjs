/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "http",
                hostname: "textures.minecraft.net",
                pathname: "/texture/**",
            },
        ],
    },
};

export default nextConfig;