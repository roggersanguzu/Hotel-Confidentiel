import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Keep development and production compiler artifacts isolated. This avoids
  // stale Turbopack manifests when a production build is run during local dev.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
};

export default nextConfig;
