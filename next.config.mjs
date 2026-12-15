/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "rt18-formula1-official-site.vercel.app",
          },
        ],
        destination: "https://rt18-formula1.meteora-cs.com/:path*",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
