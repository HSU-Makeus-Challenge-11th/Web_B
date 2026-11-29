"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuthHydrated, useAuthStore } from "../../stores/auth-store";

/**
 * 로그인 전용 페이지(마이페이지, 내 정보 수정)의 공통 레이아웃이에요.
 * TanStack Router의 beforeLoad + <Navigate> + <Outlet> 역할을
 * useRouter().replace + children으로 바꿨어요.
 */
export function AuthLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const isHydrated = useAuthHydrated();
  const accessToken = useAuthStore((state) => state.accessToken);
  const shouldRedirect = isHydrated && !accessToken;

  // 토큰 복원이 끝났는데 토큰이 없거나, 보는 중에 401로 토큰이 비워지면 로그인 페이지로 보내요
  useEffect(() => {
    if (shouldRedirect) router.replace("/login");
  }, [shouldRedirect, router]);

  // 복원 전에는 로그인 여부를 모르니 잠깐 기다려요 (복원 전에 보내면 로그인한 사용자도 튕겨 나가요)
  if (!isHydrated || !accessToken) {
    return <main className="py-32 text-center text-fg-secondary">로그인 정보를 확인하는 중이에요.</main>;
  }

  return children;
}
