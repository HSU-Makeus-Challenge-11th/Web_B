import type { Metadata } from "next";
import { Suspense } from "react";
import { MovieDetailPage } from "../../../screens/movies/movie-detail-page";

export const metadata: Metadata = { title: "영화 상세" };

interface MovieDetailRouteProps {
  params: Promise<{ movieId: string }>;
}

// routes/movies.$movieId.tsx → app/movies/[movieId]/page.tsx
// TanStack Router의 $movieId가 Next.js에서는 [movieId] 폴더예요.
// 워크북 2.4처럼 params는 Server Component에서 Suspense 경계 안에서 읽고, 화면(Client)에는 값만 넘겨요.
export default function Page({ params }: MovieDetailRouteProps) {
  return (
    <Suspense fallback={<main className="py-32 text-center text-fg-secondary">영화 정보를 불러오는 중이에요.</main>}>
      <MovieDetailScreen params={params} />
    </Suspense>
  );
}

async function MovieDetailScreen({ params }: MovieDetailRouteProps) {
  const { movieId } = await params;
  return <MovieDetailPage movieIdParam={movieId} />;
}
