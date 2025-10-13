/** @type {import('next').NextConfig} */

const nextConfig = {
    images: {
      remotePatterns: [
        { protocol: "https", hostname: "images.unsplash.com" },
        // agrega más si usas otros dominios de imágenes:
        { protocol: "https", hostname: "plus.unsplash.com" },
        { protocol: "https", hostname: "tailwindcss.com" },
      ],
    },
  };
export default nextConfig;
  
