"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";

export default function MemberLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const accessToken = useAuthStore((state) => state.accessToken);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !accessToken) {
      router.replace("/login");
    }
  }, [mounted, accessToken, router]);

  if (!mounted || !accessToken) {
    return (
      <main className="min-h-[calc(100vh-148px)] w-full bg-[#F6F7F9]">
        <p className="p-5">로그인 상태를 확인하는 중이에요.</p>
      </main>
    );
  }

  return <>{children}</>;
}
