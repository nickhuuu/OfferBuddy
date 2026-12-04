import type { NextConfig } from "next";

const isDemoExport = process.env.NEXT_PUBLIC_DEMO_MODE === "1";
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const backendProxy =
  process.env.BACKEND_PROXY_URL || "http://127.0.0.1:8001";

const nextConfig: NextConfig = {
  devIndicators: false,
  ...(isDemoExport
    ? {
        output: "export" as const,
        trailingSlash: true,
        ...(basePath ? { basePath } : {}),
        images: { unoptimized: true },
      }
    : {
        experimental: {
          proxyClientMaxBodySize: "80mb",
        },
        async rewrites() {
          return [{ source: "/api/:path*", destination: `${backendProxy}/api/:path*` }];
        },
      }),
};

export default nextConfig;
