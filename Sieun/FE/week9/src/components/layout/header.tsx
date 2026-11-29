"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMeQuery } from "../../hooks/use-me-query";
import { useAuthHydrated, useAuthStore } from "../../stores/auth-store";
import { cn } from "../../utils/cn";
import { Icon } from "../common/icon";

const navLinkClassName = "text-[15px] font-medium text-fg-secondary hover:text-fg";
const activeNavLinkClassName = "font-semibold text-fg underline underline-offset-4";

/**
 * 지금 주소(pathname)는 요청을 받아야 알 수 있는 값이라, Cache Components에서는 Suspense 경계 안에서 읽어야 해요.
 * layout.tsx에서 <Suspense fallback={<HeaderView pathname={null} />}>로 감싸서,
 * 주소를 모르는 동안에는 메뉴 강조만 빠진 같은 모양의 헤더를 먼저 보여 줘요.
 */
export function Header() {
  // TanStack Router의 useLocation().pathname → Next.js의 usePathname()
  const pathname = usePathname();
  return <HeaderView pathname={pathname} />;
}

export function HeaderView({ pathname }: { pathname: string | null }) {
  const currentPath = pathname ?? "";
  const isMoviesActive = currentPath === "/" || currentPath.startsWith("/movies");
  const isSearchActive = currentPath.startsWith("/search");
  const isMyPageActive = currentPath.startsWith("/me");
  const isHydrated = useAuthHydrated();
  const accessToken = useAuthStore((state) => state.accessToken);
  const meQuery = useMeQuery();

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex h-22 w-[1280px] items-center justify-between">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg border-2 border-fg">
              <Icon name="movie" />
            </span>
            <span className="text-[22px] font-bold tracking-tight">UMCine</span>
          </Link>

          <nav aria-label="주요 메뉴">
            <ul className="flex gap-7">
              <li>
                <Link
                  href="/"
                  className={cn(navLinkClassName, isMoviesActive && activeNavLinkClassName)}
                  aria-current={isMoviesActive ? "page" : undefined}
                >
                  영화
                </Link>
              </li>
              <li>
                <Link
                  href="/search"
                  className={cn(navLinkClassName, isSearchActive && activeNavLinkClassName)}
                  aria-current={isSearchActive ? "page" : undefined}
                >
                  검색
                </Link>
              </li>
              <li>
                <Link
                  href="/me"
                  className={cn(navLinkClassName, isMyPageActive && activeNavLinkClassName)}
                  aria-current={isMyPageActive ? "page" : undefined}
                >
                  내 정보
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/search"
            aria-label="검색"
            className="flex size-10 items-center justify-center rounded-lg border border-line hover:bg-page"
          >
            <Icon name="search" />
          </Link>
          {/* 토큰 복원 전·첫 조회 중: 버튼 크기 로딩 표시 / 로그인 전: 로그인 링크 / 토큰 있음: 마이페이지 링크 */}
          {/* 서버 HTML에는 토큰이 없어서, 복원 전에는 로그인 버튼 대신 로딩 표시를 보여 줘야 화면이 깜빡이지 않아요 */}
          {!isHydrated ? (
            <span className="h-10 w-24 animate-pulse rounded-lg bg-gray-200" />
          ) : !accessToken ? (
            <Link
              href="/login"
              className="flex h-10 items-center rounded-lg bg-action px-4 text-sm font-semibold text-white hover:bg-action-hover active:bg-action-pressed"
            >
              로그인
            </Link>
          ) : meQuery.isLoading ? (
            <span className="h-10 w-24 animate-pulse rounded-lg bg-gray-200" />
          ) : (
            <Link
              href="/me"
              className="flex h-10 items-center rounded-lg bg-action px-4 text-sm font-semibold text-white hover:bg-action-hover active:bg-action-pressed"
            >
              마이페이지
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
