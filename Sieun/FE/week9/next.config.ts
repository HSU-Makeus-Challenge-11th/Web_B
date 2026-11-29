import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Vite의 @tailwindcss/vite 대신, 예제 프로젝트처럼 Turbopack에서 Tailwind를 처리해요
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // next/image로 TMDB 포스터와 배경 이미지를 최적화하려면 이미지 서버를 허용해야 해요
  images: {
    remotePatterns: [{ protocol: "https", hostname: "image.tmdb.org", pathname: "/t/p/**" }],
  },
};

export default nextConfig;
