/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode for better development experience
  reactStrictMode: true,
  
  // Optimize images
  images: {
    formats: ['image/avif', 'image/webp'],
  },

  // Ensure trailing slashes are consistent
  trailingSlash: false,

  // Production optimizations
  poweredByHeader: false,
};

export default nextConfig;
