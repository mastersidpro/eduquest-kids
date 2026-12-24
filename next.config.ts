import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.tailwind.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.tailwind.css",
      },
    },
  },
};

export default nextConfig;
