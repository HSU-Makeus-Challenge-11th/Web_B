import { apiClient } from "../api-client";
import type { ApiResponse } from "../api-response";
import { authApi } from "../auth-api";

export interface Rating {
  ratingId: number;
  movieId: number;
  score: number;
  comment: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateRatingRequest {
  movieId: number;
  score: number;
  comment?: string;
}

export interface UpdateRatingRequest {
  score: number;
  comment?: string;
}

/**
 * GET /members/{memberId}/ratings: 회원의 평점 목록 (공개 API라 토큰이 필요 없어요)
 * 서버에 따라 배열을 그대로 주거나 공통 응답 형식(result)에 담아 줘서 둘 다 받아요.
 */
export async function getMemberRatings(memberId: number): Promise<Rating[]> {
  const response = await apiClient.get(`members/${memberId}/ratings`).json<Rating[] | ApiResponse<Rating[]>>();
  return Array.isArray(response) ? response : response.result;
}

/** POST /ratings: 평점 등록 */
export async function createRating(body: CreateRatingRequest): Promise<Rating> {
  const response = await authApi.post("ratings", { json: body }).json<ApiResponse<Rating>>();
  return response.result;
}

/** PATCH /ratings/{ratingId}: 평점 수정 */
export async function updateRating(ratingId: number, body: UpdateRatingRequest): Promise<Rating> {
  const response = await authApi.patch(`ratings/${ratingId}`, { json: body }).json<ApiResponse<Rating>>();
  return response.result;
}

/** DELETE /ratings/{ratingId}: 평점 삭제 */
export async function deleteRating(ratingId: number): Promise<void> {
  await authApi.delete(`ratings/${ratingId}`).json<ApiResponse<null>>();
}
