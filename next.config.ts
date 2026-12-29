
import type { NextConfig } from "next";

function pagesBasePath() {
  const raw = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  if (!raw || raw === "/") return "";

  return raw.endsWith("/") ? raw.slice(0, -1) : raw;
}

const basePath = pagesBasePath();

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,

  ...(basePath ? { basePath } : {}),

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
