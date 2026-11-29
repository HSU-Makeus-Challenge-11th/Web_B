import type { Metadata } from "next";
import { MyPage } from "../../../screens/members/my-page";

export const metadata: Metadata = { title: "내 정보" };

// routes/(auth)/me.index.tsx → app/(auth)/me/page.tsx
export default function Page() {
  return <MyPage />;
}
