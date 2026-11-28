import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 全站都是构建期生成的静态页：导出到 out/，由 Nginx 直接托管，不需要 Node 进程
  output: "export",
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
