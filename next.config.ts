import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // `next dev` is bound to 0.0.0.0, and the documented URL is 127.0.0.1.
  // Without this, the dev server blocks HMR and the page never hydrates.
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    unoptimized: true,
  },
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
