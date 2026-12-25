import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/** @param {string} phase @returns {import('next').NextConfig} */
const nextConfig = (phase) => ({
  reactStrictMode: true,
  cacheComponents: true,
  async headers() {
    const staticCacheControl =
      phase === PHASE_DEVELOPMENT_SERVER
        ? "no-store, max-age=0"
        : "public, max-age=31536000, immutable";

    return [
      {
        source: "/(.*)",
        headers: [
          // SAMEORIGIN permits same-origin embeds while blocking other sites.
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/assets/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=3600, must-revalidate" },
        ],
      },
      {
        source: "/_next/static/(.*)",
        headers: [
          { key: "Cache-Control", value: staticCacheControl },
        ],
      },
    ];
  },
});

export default nextConfig;
