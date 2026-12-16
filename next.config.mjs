/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    // Guide consolidation (2026-12-12): near-duplicate guides merged into
    // one strong page per cluster; old URLs 308 to the survivor section.
    const merged = [
      ["/guides/chicken-coop-size-for-4-hens", "/guides/chicken-coop-size-for-10-hens#4-hens"],
      ["/guides/chicken-coop-size-for-6-hens", "/guides/chicken-coop-size-for-10-hens#6-hens"],
      ["/guides/chicken-coop-size-for-12-hens", "/guides/chicken-coop-size-for-10-hens#12-hens"],
      ["/guides/chicken-coop-size-for-20-hens", "/guides/chicken-coop-size-for-10-hens#20-hens"],
      ["/guides/chicken-coop-size-for-25-hens", "/guides/chicken-coop-size-for-10-hens#25-hens"],
      ["/guides/chicken-coop-size-for-30-hens", "/guides/chicken-coop-size-for-10-hens#30-hens"],
      ["/guides/how-many-chickens-fit-in-a-4x4-coop", "/guides/how-many-chickens-fit-in-a-4x8-coop#4x4-coop"],
      ["/guides/how-many-chickens-fit-in-a-4x6-coop", "/guides/how-many-chickens-fit-in-a-4x8-coop#4x6-coop"],
      ["/guides/how-many-chickens-fit-in-a-6x8-coop", "/guides/how-many-chickens-fit-in-a-4x8-coop#6x8-coop"],
      ["/guides/how-many-chickens-fit-in-an-8x8-coop", "/guides/how-many-chickens-fit-in-a-4x8-coop#8x8-coop"],
      ["/blog/brooder-setup-week-by-week-checklist", "/guides/brooder-setup-week-by-week-checklist"],
      ["/blog/duck-coop-mistakes-beginners-make", "/guides/duck-coop-mistakes-beginners-make"],
      ["/guides/coturnix-quail-cage-setup-guide", "/guides/quail-cage-size-guide"],
      // Legacy calculator URLs that were returning 404.
      ["/chicken-brooder-size-calculator", "/brooder-planner"],
      ["/chicken-space-calculator", "/chicken-coop-size-calculator"],
    ];
    return merged.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        // Embeddable widgets (/embed/<tool>): same hardening as the rest
        // of the site, except framing is allowed so bloggers can iframe
        // them. Scoped to /embed/* only — everything else stays DENY.
        source: "/embed/:path+",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; frame-ancestors *; base-uri 'self'; form-action 'self'",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        // Whole site except the /embed/* widgets (handled above):
        // framing denied.
        source: "/((?!embed/).*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/og.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
