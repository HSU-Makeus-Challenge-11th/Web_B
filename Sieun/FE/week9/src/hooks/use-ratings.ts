import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getApiErrorMessage } from "../api/api-response";
import {
  createRating,
  deleteRating,
  getMemberRatings,
  updateRating,
  type Rating,
} from "../api/ratings/ratings";
import { useAuthStore } from "../stores/auth-store";
import { getMemberIdFromToken } from "../utils/get-member-id-from-token";

const memberRatingsQueryKey = (memberId: number | null) => ["ratings", "member", memberId] as const;

function useMyMemberId() {
  return useAuthStore((state) => getMemberIdFromToken(state.accessToken));
}

/** 내 평점 목록. 영화 상세에서 이 영화에 남긴 평점을 찾을 때 써요 */
export function useMyRatingsQuery() {
  const memberId = useMyMemberId();

  return useQuery({
    queryKey: memberRatingsQueryKey(memberId),
    queryFn: () => getMemberRatings(memberId!),
    enabled: memberId !== null,
  });
}

interface SaveRatingVariables {
  movieId: number;
  score: number;
  comment: string;
  /** 이미 남긴 평점이 있으면 수정(PATCH), 없으면 등록(POST)해요 */
  ratingId?: number;
}

/** 평점 등록/수정/삭제. 응답에 바뀐 평점이 담겨 오므로 목록 캐시를 setQueryData로 바로 고쳐요 */
export function useRatingMutations() {
  const queryClient = useQueryClient();
  const memberId = useMyMemberId();

  const updateCache = (updater: (prev: Rating[]) => Rating[]) => {
    queryClient.setQueryData<Rating[]>(memberRatingsQueryKey(memberId), (prev) => (prev ? updater(prev) : prev));
  };

  const saveRatingMutation = useMutation({
    mutationFn: ({ movieId, score, comment, ratingId }: SaveRatingVariables) => {
      // 빈 후기는 보내지 않아요
      const body = { score, comment: comment.trim() || undefined };
      return ratingId ? updateRating(ratingId, body) : createRating({ movieId, ...body });
    },
    onSuccess: (rating, { ratingId }) => {
      updateCache((prev) =>
        ratingId ? prev.map((item) => (item.ratingId === rating.ratingId ? rating : item)) : [...prev, rating],
      );
      alert(ratingId ? "평점을 수정했어요." : "평점을 등록했어요.");
    },
    onError: (error) => {
      alert(getApiErrorMessage(error, "평점을 저장하지 못했어요. 다시 시도해 주세요."));
    },
  });

  const deleteRatingMutation = useMutation({
    mutationFn: (ratingId: number) => deleteRating(ratingId),
    onSuccess: (_, ratingId) => {
      updateCache((prev) => prev.filter((item) => item.ratingId !== ratingId));
      alert("평점을 삭제했어요.");
    },
    onError: (error) => {
      alert(getApiErrorMessage(error, "평점을 삭제하지 못했어요. 다시 시도해 주세요."));
    },
  });

  return { saveRatingMutation, deleteRatingMutation };
}
