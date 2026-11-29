"use client";

import { useQueries } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import { getMovieDetail } from "../../api/movies/get-movie-detail";
import { ProfileAvatar } from "../../components/members/profile-avatar";
import { MovieGrid } from "../../components/movies/movie-grid";
import { Pagination } from "../../components/movies/pagination";
import { useFavoritesQuery } from "../../hooks/use-favorites";
import { useMeQuery } from "../../hooks/use-me-query";
import { useProfileStore } from "../../stores/profile-store";

const FAVORITES_PER_PAGE = 10;

function FavoriteMovies() {
  // 즐겨찾기 목록은 서버(GET /favorites)에서 받아요. 서버가 최근에 등록한 순서로 줘요
  const favoritesQuery = useFavoritesQuery();
  const [page, setPage] = useState(1);

  const movieIds = favoritesQuery.data?.map((favorite) => favorite.movieId) ?? [];
  const totalPages = Math.max(1, Math.ceil(movieIds.length / FAVORITES_PER_PAGE));
  // 즐겨찾기를 해제해 마지막 페이지가 사라져도 빈 페이지가 보이지 않게 해요
  const currentPage = Math.min(page, totalPages);
  const pageMovieIds = movieIds.slice((currentPage - 1) * FAVORITES_PER_PAGE, currentPage * FAVORITES_PER_PAGE);

  // 상세 화면과 같은 queryKey를 써서 이미 받은 영화 정보는 캐시를 재사용해요
  const movieQueries = useQueries({
    queries: pageMovieIds.map((movieId) => ({
      queryKey: ["movies", "detail", movieId],
      queryFn: () => getMovieDetail(movieId),
    })),
  });

  if (favoritesQuery.isPending) {
    return <p className="py-16 text-center text-[15px] text-fg-secondary">즐겨찾기 목록을 불러오는 중이에요.</p>;
  }

  if (favoritesQuery.isError) {
    return <p className="py-16 text-center text-[15px] text-danger">즐겨찾기 목록을 불러오지 못했어요.</p>;
  }

  if (movieIds.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-[15px] text-fg-secondary">아직 즐겨찾기한 영화가 없어요.</p>
        <Link href="/" className="mt-3 inline-block text-sm font-semibold text-action hover:underline">
          영화 둘러보기
        </Link>
      </div>
    );
  }

  if (movieQueries.some((query) => query.isPending)) {
    return <p className="py-16 text-center text-[15px] text-fg-secondary">즐겨찾기한 영화를 불러오는 중이에요.</p>;
  }

  const movies = movieQueries.flatMap((query) => (query.data ? [query.data] : []));
  const failedCount = movieQueries.length - movies.length;

  return (
    <>
      <MovieGrid movies={movies} />
      {failedCount > 0 && (
        <p className="mt-4 text-sm text-danger">영화 {failedCount}개의 정보를 불러오지 못했어요.</p>
      )}
      <div className="mt-8">
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </>
  );
}

export function MyPage() {
  const profile = useProfileStore((state) => state.profile);
  // 닉네임과 이메일은 내 정보 조회 캐시에서 읽어요. 수정 후 setQueryData로 바로 바뀌어요
  const meQuery = useMeQuery();
  const nickname = meQuery.data?.nickname ?? profile.nickname;
  const email = meQuery.data?.email ?? profile.email;

  return (
    <main className="mx-auto w-[1280px] pt-12 pb-20">
      <div className="flex items-center justify-between border-b border-line pb-6">
        <h1 className="text-[32px] leading-10 font-bold tracking-tight">내 정보</h1>
        <Link
          href="/me/edit"
          className="flex h-10 items-center rounded-lg bg-action px-4 text-sm font-semibold text-white hover:bg-action-hover active:bg-action-pressed"
        >
          정보 수정
        </Link>
      </div>

      <section className="border-b border-line py-6">
        <h2 className="text-[15px] font-bold">기본 정보</h2>
        <div className="mt-5 flex items-center gap-8">
          <ProfileAvatar imageUrl={profile.profileImageUrl} />
          <dl className="grid flex-1 grid-cols-2">
            <div>
              <dt className="text-xs text-fg-tertiary">닉네임</dt>
              <dd className="mt-1 text-[15px] font-semibold">{nickname}</dd>
            </div>
            <div>
              <dt className="text-xs text-fg-tertiary">이메일</dt>
              <dd className="mt-1 text-[15px] font-semibold">{email}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="pt-6">
        <h2 className="mb-5 text-[15px] font-bold">내 즐겨찾기</h2>
        <FavoriteMovies />
      </section>
    </main>
  );
}
