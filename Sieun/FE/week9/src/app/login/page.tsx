import type { Metadata } from "next";
import { LoginPage } from "../../screens/auth/login-page";

export const metadata: Metadata = { title: "로그인" };

// routes/login.tsx → app/login/page.tsx
// 기존 beforeLoad(토큰이 있으면 홈으로)는 localStorage를 읽어야 해서 서버에서 할 수 없어요. LoginPage(Client)로 옮겼어요.
export default function Page() {
  return <LoginPage />;
}
