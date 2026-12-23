import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/projects",
        destination: "/#work",
        permanent: true,
      },
      {
        source: "/work",
        destination: "/#work",
        permanent: true,
      },
      {
        source: "/work/bingd",
        destination: "/#work",
        permanent: true,
      },
      {
        source: "/work/limsly",
        destination: "/#work",
        permanent: true,
      },
      {
        source: "/work/prophet",
        destination: "/#work",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/#experience",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/#contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
