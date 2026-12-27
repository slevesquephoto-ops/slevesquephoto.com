import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Cloudinary optimise déjà les photos : on n'utilise pas l'optimiseur de Vercel.
    loader: "custom",
    loaderFile: "./src/lib/cloudinary-loader.ts",
    // Peu de largeurs = peu de transformations Cloudinary.
    deviceSizes: [640, 828, 1200, 1600, 2400],
    imageSizes: [128, 256, 384],
  },
};

export default nextConfig;
