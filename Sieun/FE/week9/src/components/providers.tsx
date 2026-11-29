"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useEffect, useState, type ReactNode } from "react";
import { useAuthStore } from "../stores/auth-store";

const ONE_MINUTE = 60 * 1000;

/**
 * Vite의 main.tsx에서 하던 Provider 설정을 옮긴 Client Component예요.
 * QueryClient는 상태를 가지므로 Server Component인 layout.tsx에서 직접 만들 수 없어요.
 */
export function Providers({ children }: { children: ReactNode }) {
  // 컴포넌트 밖에서 만들면 서버에서 여러 사용자의 요청이 같은 캐시를 공유할 수 있어서, 한 번만 만들도록 useState에 둬요
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: { queries: { staleTime: ONE_MINUTE } } }),
  );

  // 브라우저에서 화면이 붙은 뒤에 localStorage의 토큰을 복원해요
  useEffect(() => {
    void useAuthStore.persist.rehydrate();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
