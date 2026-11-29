import { useQuery } from "@tanstack/react-query";
import { getMe } from "../api/members/me";
import { useAuthStore } from "../stores/auth-store";

export const ME_QUERY_KEY = ["members", "me"] as const;

/** 헤더, 내 정보, 내 정보 수정 화면이 같은 캐시를 함께 써요. */
export function useMeQuery() {
  const accessToken = useAuthStore((state) => state.accessToken);

  return useQuery({
    queryKey: ME_QUERY_KEY,
    queryFn: getMe,
    // 토큰이 있을 때만 조회해요
    enabled: Boolean(accessToken),
    // 내 정보는 자주 바뀌지 않으므로 5분 동안 최신으로 취급해요
    staleTime: 5 * 60 * 1000,
    // 401로 토큰을 지운 뒤 같은 조회를 자동 재시도하지 않아요
    retry: false,
  });
}
