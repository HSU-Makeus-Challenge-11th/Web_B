import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface AuthStore {
  accessToken: string | null;
  setAccessToken: (accessToken: string | null) => void;
}

// 새로고침해도 로그인이 유지되도록 토큰을 localStorage에 저장해요.
// Next.js는 Client Component도 처음 HTML을 서버에서 만들고, 서버에는 localStorage가 없어요.
// 그래서 skipHydration으로 자동 복원을 끄고, 브라우저에서 화면이 붙은 뒤(AuthStoreHydrator) 복원해요.
// 이렇게 해야 서버 HTML(토큰 없음)과 브라우저의 첫 화면이 같아서 hydration 오류가 나지 않아요.
export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      accessToken: null,
      setAccessToken: (accessToken) => set({ accessToken }),
    }),
    {
      name: "umcine-auth-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ accessToken: state.accessToken }),
      skipHydration: true,
    },
  ),
);

const subscribeHydration = (onChange: () => void) => useAuthStore.persist.onFinishHydration(onChange);

/** localStorage에서 토큰 복원이 끝났는지. 끝나기 전에는 "로그인 안 됨"으로 단정하면 안 돼요. */
export function useAuthHydrated() {
  return useSyncExternalStore(
    subscribeHydration,
    () => useAuthStore.persist.hasHydrated(),
    () => false, // 서버에서는 항상 복원 전
  );
}
