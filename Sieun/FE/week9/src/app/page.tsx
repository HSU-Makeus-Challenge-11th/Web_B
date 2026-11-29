import type { Metadata } from "next";
import { MovieListPage } from "../screens/movies/movie-list-page";

export const metadata: Metadata = {
  title: "영화 목록",
  description: "지금 인기 있는 영화를 둘러봐요.",
};

// routes/index.tsx → app/page.tsx (/)
export default function HomePage() {
  return <MovieListPage />;
}
