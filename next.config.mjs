/** @type {import('next').NextConfig} */
const nextConfig = {
  // Produce a fully static site in `out/` for Azure Static Web Apps
  output: "export",
  reactStrictMode: true,
  images: {
    // Allow remote avatars / screenshots without the optimizer (keeps it static-export friendly)
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
};

export default nextConfig;
