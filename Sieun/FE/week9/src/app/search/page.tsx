import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchPage } from "../../screens/movies/search-page";

export const metadata: Metadata = {
  title: "영화 검색",
  description: "제목이나 원제로 영화를 찾아봐요.",
};

// routes/search.tsx → app/search/page.tsx
// 검색어(?query=)는 요청을 받아야 알 수 있는 값이라, useSearchParams를 쓰는 화면을 Suspense 경계 안에 둬요
export default function Page() {
  return (
    <Suspense fallback={<main className="py-32 text-center text-fg-secondary">검색 화면을 준비하는 중이에요.</main>}>
      <SearchPage />
    </Suspense>
  );
}
