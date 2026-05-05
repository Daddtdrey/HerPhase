/** @type {import('next').NextConfig} */
const nextConfig = {
  // Serve sw.js from public/ without Next.js processing it
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Content-Type", value: "application/javascript" },
        ],
      },
    ];
  },
};

export default nextConfig;
