/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["lh3.googleusercontent.com", "avatars.githubusercontent.com"],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
  // Ensure serverless functions can access the database
  serverExternalPackages: ["@prisma/client", "bcryptjs"],
};

export default nextConfig;