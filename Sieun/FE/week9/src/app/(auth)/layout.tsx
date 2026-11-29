import type { ReactNode } from "react";
import { AuthLayout } from "../../components/layout/auth-layout";

// routes/(auth)/route.tsx → app/(auth)/layout.tsx
// Next.js도 괄호 폴더(Route Group)는 주소에 들어가지 않아서 /me, /me/edit 주소는 그대로예요.
// 토큰은 localStorage에 있어서 서버에서는 로그인 여부를 알 수 없으므로, 검사는 AuthLayout(Client)에서 해요.
export default function Layout({ children }: { children: ReactNode }) {
  return <AuthLayout>{children}</AuthLayout>;
}
