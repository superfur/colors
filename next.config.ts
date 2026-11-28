import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 全站都是构建期生成的静态页，用不到 Cache Components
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
