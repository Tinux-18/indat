import withBundleAnalyzer from "@next/bundle-analyzer"
import createNextIntlPlugin from "next-intl/plugin"
import { env } from "./env.mjs"

const withNextIntl = createNextIntlPlugin()

/**
 * @type {import('next').NextConfig}
 */
const baseConfig = {
  reactStrictMode: true,
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.pexels.com" }],
  },
  rewrites() {
    return [
      { source: "/healthz", destination: "/api/health" },
      { source: "/api/healthz", destination: "/api/health" },
      { source: "/health", destination: "/api/health" },
      { source: "/ping", destination: "/api/health" },
    ]
  },
}

// Plain function composition: each plugin takes and returns a config object.
// (next-compose-plugins was dropped: it fed Next's default config back in as
// user config, which made Next warn about options this project never set.)
export default withBundleAnalyzer({ enabled: env.ANALYZE })(withNextIntl(baseConfig))
