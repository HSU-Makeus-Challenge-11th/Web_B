"use client";

import { useRouter } from "next/navigation";
import { useFavoritesQuery, useFavoriteStatusQuery, useToggleFavoriteMutation } from "../../hooks/use-favorites";
import { useAuthStore } from "../../stores/auth-store";
import { cn } from "../../utils/cn";
import { Icon } from "../common/icon";

interface BookmarkButtonProps {
  movieId: number;
  movieTitle: string;
  /** overlay: 포스터 위 아이콘 버튼, detail: 상세 화면의 즐겨찾기 버튼 */
  variant: "overlay" | "detail";
  className?: string;
}

/** 영화 카드: 카드마다 요청하지 않도록 내 즐겨찾기 목록(GET /favorites) 하나로 판단해요 */
function useIsFavoriteFromList(movieId: number, enabled: boolean) {
  const favoritesQuery = useFavoritesQuery({ enabled });
  if (!enabled) return false;
  return favoritesQuery.data?.some((favorite) => favorite.movieId === movieId) ?? false;
}

/** 영화 상세: 이 영화 하나의 상태(GET /favorites/{movieId})로 판단해요 */
function useIsFavoriteFromStatus(movieId: number, enabled: boolean) {
  const statusQuery = useFavoriteStatusQuery(movieId, { enabled });
  if (!enabled) return false;
  return statusQuery.data?.isFavorite ?? false;
}

export function BookmarkButton({ movieId, movieTitle, variant, className }: BookmarkButtonProps) {
  const router = useRouter();
  const accessToken = useAuthStore((state) => state.accessToken);
  const toggleFavoriteMutation = useToggleFavoriteMutation();

  const isDetail = variant === "detail";
  const isFavoriteInList = useIsFavoriteFromList(movieId, !isDetail);
  const isFavoriteInStatus = useIsFavoriteFromStatus(movieId, isDetail);
  const isBookmarked = Boolean(accessToken) && (isDetail ? isFavoriteInStatus : isFavoriteInList);
  const iconName = isBookmarked ? "bookmark" : "bookmark-outline";

  const handleClick = () => {
    // 즐겨찾기는 로그인한 회원의 데이터라서 로그인이 필요해요
    if (!accessToken) {
      alert("로그인 후 즐겨찾기할 수 있어요.");
      router.push("/login");
      return;
    }
    if (toggleFavoriteMutation.isPending) return;
    toggleFavoriteMutation.mutate({ movieId, isFavorite: isBookmarked });
  };

  if (isDetail) {
    return (
      <button
        type="button"
        aria-pressed={isBookmarked}
        disabled={toggleFavoriteMutation.isPending}
        onClick={handleClick}
        className={cn(
          "flex h-10 items-center gap-1.5 rounded-lg px-4 text-sm font-semibold text-white disabled:opacity-70",
          isBookmarked ? "bg-action-pressed hover:bg-action-hover" : "bg-action hover:bg-action-hover",
          className,
        )}
      >
        <Icon name={iconName} className="size-[18px]" />
        {isBookmarked ? "즐겨찾기 해제" : "즐겨찾기"}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-label={isBookmarked ? `${movieTitle} 북마크 해제` : `${movieTitle} 북마크`}
      aria-pressed={isBookmarked}
      disabled={toggleFavoriteMutation.isPending}
      onClick={handleClick}
      className={cn(
        "flex size-8 items-center justify-center rounded-lg border-[1.5px] text-white transition-colors disabled:opacity-70",
        isBookmarked
          ? "border-action bg-action hover:border-action-hover hover:bg-action-hover"
          : "border-white/90 bg-fg/60 hover:bg-fg/80",
        className,
      )}
    >
      <Icon name={iconName} />
    </button>
  );
}
