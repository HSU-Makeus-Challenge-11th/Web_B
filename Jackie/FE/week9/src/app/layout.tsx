import type { Metadata } from "next";
import type { ReactNode } from "react";
import Providers from "./providers";
import Header from "../components/layout/header";
import Footer from "../components/layout/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "UMCine",
  description: "영화 검색 및 평점 서비스",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
