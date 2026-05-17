/** @type {import('next').NextConfig} */
const nextConfig = {
  /* Enable static export for deployment flexibility */
  reactStrictMode: true,
  /* Transpile packages for Three.js ecosystem */
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
};

export default nextConfig;
