import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addFavorite,
  getFavorites,
  getFavoriteStatus,
  removeFavorite,
  type Favorite,
  type FavoriteStatus,
} from "../api/favorites/favorites";
import { getApiError, getApiErrorMessage } from "../api/api-response";
import { useAuthStore } from "../stores/auth-store";

export const FAVORITES_QUERY_KEY = ["favorites", "list"] as const;
export const favoriteStatusQueryKey = (movieId: number) => ["favorites", "status", movieId] as const;

/** 마이페이지, 영화 카드: 내 즐겨찾기 목록 한 번만 받아서 함께 써요 */
export function useFavoritesQuery({ enabled = true }: { enabled?: boolean } = {}) {
  const accessToken = useAuthStore((state) => state.accessToken);

  return useQuery({
    queryKey: FAVORITES_QUERY_KEY,
    queryFn: getFavorites,
    enabled: enabled && Boolean(accessToken),
    retry: false,
  });
}

/** 영화 상세: 이 영화를 즐겨찾기했는지 */
export function useFavoriteStatusQuery(movieId: number, { enabled = true }: { enabled?: boolean } = {}) {
  const accessToken = useAuthStore((state) => state.accessToken);

  return useQuery({
    queryKey: favoriteStatusQueryKey(movieId),
    queryFn: () => getFavoriteStatus(movieId),
    enabled: enabled && Boolean(accessToken),
    retry: false,
  });
}

interface ToggleFavoriteVariables {
  movieId: number;
  /** 지금 즐겨찾기한 상태인지. true면 해제, false면 등록해요 */
  isFavorite: boolean;
}

/** 즐겨찾기 등록/해제. 성공하면 목록과 상태 캐시를 setQueryData로 바로 고쳐요 */
export function useToggleFavoriteMutation() {
  const queryClient = useQueryClient();

  const setFavoriteCache = (movieId: number, favorite: Favorite | null) => {
    queryClient.setQueryData<FavoriteStatus>(favoriteStatusQueryKey(movieId), { isFavorite: Boolean(favorite) });
    queryClient.setQueryData<Favorite[]>(FAVORITES_QUERY_KEY, (prev) => {
      // 목록을 아직 받은 적이 없으면 그대로 두고, 필요할 때 서버에서 받아요
      if (!prev) return prev;
      const others = prev.filter((item) => item.movieId !== movieId);
      // 서버도 최근에 등록한 순서로 주므로 맨 앞에 넣어요
      return favorite ? [favorite, ...others] : others;
    });
  };

  return useMutation({
    mutationFn: async ({ movieId, isFavorite }: ToggleFavoriteVariables) => {
      if (isFavorite) {
        await removeFavorite(movieId);
        return null;
      }
      return addFavorite(movieId);
    },
    onSuccess: (favorite, { movieId }) => {
      setFavoriteCache(movieId, favorite);
    },
    onError: (error, { movieId }) => {
      const { code } = getApiError(error);
      // 이미 등록됐거나(409) 이미 해제된(404) 경우는 화면이 서버와 어긋난 것이라 다시 받아 맞춰요
      if (code === "FAVORITE409_1" || code === "FAVORITE404_1") {
        queryClient.invalidateQueries({ queryKey: favoriteStatusQueryKey(movieId) });
        queryClient.invalidateQueries({ queryKey: FAVORITES_QUERY_KEY });
      }
      alert(getApiErrorMessage(error, "즐겨찾기를 변경하지 못했어요. 다시 시도해 주세요."));
    },
  });
}
