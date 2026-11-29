import { useAuthStore } from "../stores/auth-store";
import { apiClient } from "./api-client";

// apiClient 설정을 이어받고, 인증 헤더 처리를 더한 인스턴스예요
export const authApi = apiClient.extend({
  hooks: {
    beforeRequest: [
      ({ request }) => {
        // 컴포넌트 바깥이라 getState()로 최신 토큰을 읽어요
        const accessToken = useAuthStore.getState().accessToken;
        if (accessToken) {
          request.headers.set("Authorization", `Bearer ${accessToken}`);
        }
      },
    ],
    afterResponse: [
      ({ response }) => {
        // 인증에 실패하면 토큰을 비워요
        if (response.status === 401) {
          useAuthStore.getState().setAccessToken(null);
        }
      },
    ],
  },
});
