/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {},
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
      },
      {
        protocol: "https",
        hostname: "cdn.getmerlin.in",
      },
    ],
  },

  // The app pictures are plain files made while the site is built
  // (delivery_sdk 1.7.0, scripts/juvo-tour-fetch.mjs): browsers keep them an
  // hour, as they did when a route served them.
  async headers() {
    return [
      {
        source: "/juvo/tour/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=604800",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
    ];
  },

  typescript: {
    ignoreBuildErrors: true,
  },
  // No favicon rewrite: the tab icon is base_sdk's generated /brand-icon
  // letter tile, drawn from delivery_sdk's registered site metadata.
};

export default nextConfig;
