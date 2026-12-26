import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/guide/theories", destination: "/guide/doom", permanent: true },
      { source: "/mcu/toolkit/connection-map", destination: "/mcu/basics/phases", permanent: true },
      { source: "/mcu/toolkit/road-to-doomsday", destination: "/secret-wars", permanent: true },
      { source: "/faq", destination: "/guide/story", permanent: true },
      { source: "/doomsday/credits", destination: "/doomsday/explained#credits", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // PostHog reverse proxy: analytics go through our own domain so ad blockers don't drop them.
  async rewrites() {
    return [
      { source: "/ingest/static/:path*", destination: "https://us-assets.i.posthog.com/static/:path*" },
      { source: "/ingest/array/:path*", destination: "https://us-assets.i.posthog.com/array/:path*" },
      { source: "/ingest/:path*", destination: "https://us.i.posthog.com/:path*" },
    ];
  },
  // Required by the PostHog proxy (its API paths end in a slash).
  skipTrailingSlashRedirect: true,
  images: {
    // Phase 3: images are served from the public Supabase Storage bucket `art`.
    // Only this project's bucket, so the image optimizer can't be used for anyone else's images.
    remotePatterns: [{ protocol: "https", hostname: "ldbmehtmhpetxpbrswxj.supabase.co", pathname: "/storage/v1/object/public/art/**" }],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
