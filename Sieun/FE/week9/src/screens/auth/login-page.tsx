"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type SubmitEvent } from "react";
import { TextField } from "../../components/common/text-field";
import { useLoginMutation } from "../../hooks/use-login-mutation";
import { useAuthHydrated, useAuthStore } from "../../stores/auth-store";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEFAULT_FORM = {
  email: "",
  password: "",
};

type DefaultFormKey = keyof typeof DEFAULT_FORM;

export function LoginPage() {
  const router = useRouter();
  const isHydrated = useAuthHydrated();
  const accessToken = useAuthStore((state) => state.accessToken);

  // 7주차 routes/login.tsx의 beforeLoad(토큰이 있으면 홈으로)를 옮겼어요.
  // 토큰은 localStorage에 있어서 서버가 아닌 브라우저에서, 토큰 복원이 끝난 뒤에 검사해요.
  useEffect(() => {
    if (isHydrated && accessToken) router.replace("/");
  }, [isHydrated, accessToken, router]);

  const [form, setForm] = useState(DEFAULT_FORM);
  const loginMutation = useLoginMutation();
  const canSubmit = EMAIL_REGEX.test(form.email.trim()) && form.password.length > 0;

  const handleChangeField = (key: DefaultFormKey, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit || loginMutation.isPending) return;

    loginMutation.mutate({
      email: form.email.trim(),
      password: form.password,
    });
  };

  return (
    <main className="flex flex-1 items-center justify-center py-20">
      <form onSubmit={handleSubmit} noValidate className="w-[440px]">
        <h1 className="text-[32px] leading-10 font-bold tracking-tight">로그인</h1>

        <div className="mt-6 flex flex-col gap-5">
          <TextField
            label="이메일"
            icon="mail"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            value={form.email}
            onChange={(event) => handleChangeField("email", event.target.value)}
          />
          <TextField
            label="비밀번호"
            icon="lock"
            type="password"
            placeholder="비밀번호"
            autoComplete="current-password"
            value={form.password}
            onChange={(event) => handleChangeField("password", event.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={!canSubmit || loginMutation.isPending}
          className="mt-8 h-12 w-full rounded-lg bg-action text-[15px] font-semibold text-white hover:bg-action-hover active:bg-action-pressed disabled:bg-action-disabled"
        >
          {loginMutation.isPending ? "로그인 중" : "로그인"}
        </button>

        <p className="mt-5 text-center text-[13px] text-fg-secondary">
          처음이신가요?{" "}
          <Link href="/signup" className="font-semibold text-action hover:underline">
            회원가입
          </Link>
        </p>
      </form>
    </main>
  );
}
