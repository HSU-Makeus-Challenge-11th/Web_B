import type { ApiResponse } from "../api-response";
import { authApi } from "../auth-api";

export interface Favorite {
  favoriteId: number;
  movieId: number;
  createdAt: string;
}

export interface FavoriteStatus {
  isFavorite: boolean;
}

/** GET /favorites: 내 즐겨찾기 목록 (최근에 등록한 순서) */
export async function getFavorites(): Promise<Favorite[]> {
  const response = await authApi.get("favorites").json<ApiResponse<Favorite[]>>();
  return response.result;
}

/** GET /favorites/{movieId}: 이 영화를 즐겨찾기했는지 */
export async function getFavoriteStatus(movieId: number): Promise<FavoriteStatus> {
  const response = await authApi.get(`favorites/${movieId}`).json<ApiResponse<FavoriteStatus>>();
  return response.result;
}

/** POST /favorites: 즐겨찾기 등록 */
export async function addFavorite(movieId: number): Promise<Favorite> {
  const response = await authApi.post("favorites", { json: { movieId } }).json<ApiResponse<Favorite>>();
  return response.result;
}

/** DELETE /favorites/{movieId}: 즐겨찾기 해제 */
export async function removeFavorite(movieId: number): Promise<void> {
  await authApi.delete(`favorites/${movieId}`).json<ApiResponse<null>>();
}
