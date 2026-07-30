import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  output: "standalone",
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      { source: "/accommodation", destination: "/rooms", permanent: true },
      { source: "/rooms-and-suites", destination: "/rooms", permanent: true },
      { source: "/restaurant", destination: "/#dining", permanent: true },
      { source: "/dining", destination: "/#dining", permanent: true },
      { source: "/food", destination: "/#dining", permanent: true },
      { source: "/pool", destination: "/#pool", permanent: true },
      { source: "/spa", destination: "/#wellness", permanent: true },
      { source: "/wellness", destination: "/#wellness", permanent: true },
      { source: "/conference", destination: "/events/request?type=conference", permanent: true },
      { source: "/conferences", destination: "/events/request?type=conference", permanent: true },
      { source: "/wedding", destination: "/events/request?type=wedding", permanent: true },
      { source: "/weddings", destination: "/events/request?type=wedding", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/booking", destination: "/book", permanent: true },
      { source: "/book-now", destination: "/book", permanent: true },
      { source: "/360", destination: "/virtual-tour", permanent: true },
      { source: "/tour", destination: "/virtual-tour", permanent: true },
    ];
  },
  // Keep development and production compiler artifacts isolated. This avoids
  // stale Turbopack manifests when a production build is run during local dev.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
};

export default nextConfig;
