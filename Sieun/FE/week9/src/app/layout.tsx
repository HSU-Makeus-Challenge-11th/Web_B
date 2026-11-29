import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer } from "../components/layout/footer";
import { Header, HeaderView } from "../components/layout/header";
import { Providers } from "../components/providers";
import "./globals.css";

// Vite의 index.html <title>, <link rel="icon">을 metadata로 옮겼어요.
// 페이지마다 title을 정하면 "%s | UMCine" 형태로 붙어요.
export const metadata: Metadata = {
  title: {
    default: "UMCine",
    template: "%s | UMCine",
  },
  description: "TMDB 영화 정보를 보고 평점과 즐겨찾기를 남기는 UMCine예요.",
  icons: { icon: "/icons/movie-icons/movie.svg" },
};

// TanStack Router의 __root.tsx(Header + Outlet + Footer)를 옮긴 공통 레이아웃이에요. Outlet 자리에 children이 들어가요.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <div className="flex min-h-screen flex-col">
            {/* 헤더는 지금 주소(usePathname)를 읽어서 Suspense로 감싸요 */}
            <Suspense fallback={<HeaderView pathname={null} />}>
              <Header />
            </Suspense>
            {children}
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
