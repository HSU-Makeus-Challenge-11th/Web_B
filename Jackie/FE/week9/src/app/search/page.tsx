import { Suspense } from "react";
import { SearchPage } from "@/features/movies/search-page";

export default function Page() {
  return (
    <Suspense
      fallback={
        <main className="min-h-[calc(100vh-148px)] w-full bg-[#F6F7F9]">
          <p className="p-5">검색 페이지를 불러오는 중이에요.</p>
        </main>
      }
    >
      <SearchPage />
    </Suspense>
  );
}
