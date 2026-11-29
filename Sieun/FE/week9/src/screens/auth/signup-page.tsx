"use client";

import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import { checkEmailDuplicate } from "../../api/members/check-email-duplicate";
import { checkNicknameDuplicate } from "../../api/members/check-nickname-duplicate";
import { FieldActionButton, TextField } from "../../components/common/text-field";
import { useSignupMutation } from "../../hooks/use-signup-mutation";

// 이메일 형식 검사
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// 영문 대소문자, 숫자, 특수문자(!@#$%^&*)를 모두 포함해 8자 이상
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;

const DEFAULT_FORM = {
  email: "",
  nickname: "",
  password: "",
  passwordConfirm: "",
};

const DEFAULT_DUPLICATE_CHECK = {
  isChecking: false,
  isAvailable: false,
};

type DefaultFormKey = keyof typeof DEFAULT_FORM;
type DefaultFormValue = (typeof DEFAULT_FORM)[DefaultFormKey];
type DuplicateCheckKey = "email" | "nickname";

export function SignupPage() {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [duplicateCheck, setDuplicateCheck] = useState({
    email: DEFAULT_DUPLICATE_CHECK,
    nickname: DEFAULT_DUPLICATE_CHECK,
  });
  const signupMutation = useSignupMutation();

  // 입력값의 유효성 검사
  const isEmailValid = EMAIL_REGEX.test(form.email.trim());
  const isNicknameValid = form.nickname.trim().length >= 2 && form.nickname.trim().length <= 12;
  const isPasswordValid = PASSWORD_REGEX.test(form.password);
  const isPasswordConfirmValid = form.passwordConfirm.length > 0 && form.password === form.passwordConfirm;

  // 입력을 시작한 필드에만 오류 표시
  const showEmailError = form.email.length > 0 && !isEmailValid;
  const showNicknameError = form.nickname.length > 0 && !isNicknameValid;
  const showPasswordError = form.password.length > 0 && !isPasswordValid;
  const showPasswordConfirmError = form.passwordConfirm.length > 0 && !isPasswordConfirmValid;

  const isFormValid = isEmailValid && isNicknameValid && isPasswordValid && isPasswordConfirmValid;
  // 입력 조건과 두 중복 확인을 모두 통과해야 제출 가능
  const canSubmit = isFormValid && duplicateCheck.email.isAvailable && duplicateCheck.nickname.isAvailable;

  const handleChangeField = (key: DefaultFormKey, value: DefaultFormValue) => {
    if (key === "email" || key === "nickname") {
      if (duplicateCheck[key].isChecking) return;
      // 확인한 값을 바꾸면 다시 중복 확인해야 함
      setDuplicateCheck((prev) => ({ ...prev, [key]: DEFAULT_DUPLICATE_CHECK }));
    }
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleCheckDuplicate = async (key: DuplicateCheckKey) => {
    const isValid = key === "email" ? isEmailValid : isNicknameValid;
    if (!isValid || duplicateCheck[key].isChecking) return;

    const label = key === "email" ? "이메일" : "닉네임";
    setDuplicateCheck((prev) => ({ ...prev, [key]: { isChecking: true, isAvailable: false } }));

    try {
      const response =
        key === "email"
          ? await checkEmailDuplicate(form.email.trim())
          : await checkNicknameDuplicate(form.nickname.trim());
      const isAvailable = response.available;
      setDuplicateCheck((prev) => ({ ...prev, [key]: { ...prev[key], isAvailable } }));
      alert(isAvailable ? `사용할 수 있는 ${label}이에요.` : `이미 사용 중인 ${label}이에요.`);
    } catch {
      setDuplicateCheck((prev) => ({ ...prev, [key]: { ...prev[key], isAvailable: false } }));
      alert("중복 확인에 실패했어요. 다시 시도해 주세요.");
    } finally {
      setDuplicateCheck((prev) => ({ ...prev, [key]: { ...prev[key], isChecking: false } }));
    }
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    // 폼 제출 시 페이지 새로고침 방지
    event.preventDefault();
    if (!canSubmit || signupMutation.isPending) return;

    signupMutation.mutate({
      email: form.email.trim(),
      nickname: form.nickname.trim(),
      password: form.password,
    });
  };

  return (
    <main className="flex flex-1 items-center justify-center py-20">
      {/* noValidate는 폼 제출 시 브라우저의 기본 유효성 검사를 끔 */}
      <form onSubmit={handleSubmit} noValidate className="w-[440px]">
        <h1 className="text-[32px] leading-10 font-bold tracking-tight">회원가입</h1>

        <div className="mt-6 flex flex-col gap-5">
          <TextField
            label="이메일"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            value={form.email}
            disabled={duplicateCheck.email.isChecking}
            onChange={(event) => handleChangeField("email", event.target.value)}
            isError={showEmailError}
            message={showEmailError ? "올바른 이메일 형식으로 입력해 주세요." : undefined}
            action={
              <FieldActionButton
                disabled={!isEmailValid || duplicateCheck.email.isChecking}
                onClick={() => handleCheckDuplicate("email")}
              >
                {duplicateCheck.email.isChecking ? "확인 중" : "중복 확인"}
              </FieldActionButton>
            }
          />

          <TextField
            label="닉네임"
            placeholder="2~12자"
            autoComplete="nickname"
            value={form.nickname}
            disabled={duplicateCheck.nickname.isChecking}
            onChange={(event) => handleChangeField("nickname", event.target.value)}
            isError={showNicknameError}
            message={showNicknameError ? "닉네임은 2~12자로 입력해 주세요." : undefined}
            action={
              <FieldActionButton
                disabled={!isNicknameValid || duplicateCheck.nickname.isChecking}
                onClick={() => handleCheckDuplicate("nickname")}
              >
                {duplicateCheck.nickname.isChecking ? "확인 중" : "중복 확인"}
              </FieldActionButton>
            }
          />

          <TextField
            label="비밀번호"
            type="password"
            placeholder="8자 이상"
            autoComplete="new-password"
            value={form.password}
            onChange={(event) => handleChangeField("password", event.target.value)}
            isError={showPasswordError}
            message="영문 대소문자, 숫자, 특수문자를 모두 포함해 8자 이상 입력해 주세요."
          />

          <TextField
            label="비밀번호 확인"
            type="password"
            placeholder="다시 입력"
            autoComplete="new-password"
            value={form.passwordConfirm}
            onChange={(event) => handleChangeField("passwordConfirm", event.target.value)}
            isError={showPasswordConfirmError}
            message={showPasswordConfirmError ? "비밀번호가 일치하지 않아요." : undefined}
          />
        </div>

        <button
          type="submit"
          disabled={!canSubmit || signupMutation.isPending}
          className="mt-8 h-12 w-full rounded-lg bg-action text-[15px] font-semibold text-white hover:bg-action-hover active:bg-action-pressed disabled:bg-action-disabled"
        >
          {signupMutation.isPending ? "가입 중" : "가입하기"}
        </button>

        <p className="mt-5 text-center text-[13px] text-fg-secondary">
          이미 계정이 있나요?{" "}
          <Link href="/login" className="font-semibold text-action hover:underline">
            로그인
          </Link>
        </p>
      </form>
    </main>
  );
}
