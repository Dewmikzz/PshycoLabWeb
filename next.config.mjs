/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
               protocol: "https",
               hostname: "**",
            }
        ],
    },
    transpilePackages: ["three", "@react-three/fiber", "@react-three/drei", "react-globe.gl"]
};

export default nextConfig;
