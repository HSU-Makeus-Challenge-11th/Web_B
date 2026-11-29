"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type ChangeEvent, type SubmitEvent } from "react";
import { checkNicknameDuplicate } from "../../api/members/check-nickname-duplicate";
import { Icon } from "../../components/common/icon";
import { FieldActionButton, TextField } from "../../components/common/text-field";
import { ProfileAvatar } from "../../components/members/profile-avatar";
import { useMeQuery } from "../../hooks/use-me-query";
import { useUpdateMeMutation } from "../../hooks/use-update-me-mutation";
import { useProfileStore } from "../../stores/profile-store";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const DEFAULT_NICKNAME_CHECK = {
  isChecking: false,
  isAvailable: false,
};

export function MyEditPage() {
  const router = useRouter();
  const profile = useProfileStore((state) => state.profile);
  const updateProfile = useProfileStore((state) => state.updateProfile);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const meQuery = useMeQuery();
  const updateMeMutation = useUpdateMeMutation();

  // 서버에서 받은 내 정보를 기준으로 하고, 아직 없으면 임시 데이터를 보여 줘요
  const currentNickname = meQuery.data?.nickname ?? profile.nickname;
  const currentEmail = meQuery.data?.email ?? profile.email;

  // 직접 입력하기 전(null)에는 현재 닉네임을 보여 줘요. 조회가 늦게 끝나도 최신 값이 보여요
  const [nicknameInput, setNicknameInput] = useState<string | null>(null);
  const nickname = nicknameInput ?? currentNickname;
  const [profileImageUrl, setProfileImageUrl] = useState(profile.profileImageUrl);
  const [nicknameCheck, setNicknameCheck] = useState(DEFAULT_NICKNAME_CHECK);

  const trimmedNickname = nickname.trim();
  const isNicknameValid = trimmedNickname.length >= 2 && trimmedNickname.length <= 12;
  const isNicknameChanged = trimmedNickname !== currentNickname;
  const isImageChanged = profileImageUrl !== profile.profileImageUrl;
  const showNicknameError = nickname.length > 0 && !isNicknameValid;

  // 닉네임을 바꿨다면 중복 확인까지 통과해야 저장할 수 있어요
  const canSave =
    (isNicknameChanged || isImageChanged) &&
    isNicknameValid &&
    (!isNicknameChanged || nicknameCheck.isAvailable);

  const handleChangeNickname = (value: string) => {
    if (nicknameCheck.isChecking) return;
    setNicknameCheck(DEFAULT_NICKNAME_CHECK);
    setNicknameInput(value);
  };

  const handleCheckNickname = async () => {
    if (!isNicknameValid || nicknameCheck.isChecking) return;

    setNicknameCheck({ isChecking: true, isAvailable: false });
    try {
      const { available } = await checkNicknameDuplicate(trimmedNickname);
      setNicknameCheck((prev) => ({ ...prev, isAvailable: available }));
      alert(available ? "사용할 수 있는 닉네임이에요." : "이미 사용 중인 닉네임이에요.");
    } catch {
      alert("중복 확인에 실패했어요. 다시 시도해 주세요.");
    } finally {
      setNicknameCheck((prev) => ({ ...prev, isChecking: false }));
    }
  };

  const handleChangeImage = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // 같은 파일을 다시 골라도 change 이벤트가 발생하도록 비워 둬요
    event.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("이미지 파일만 선택할 수 있어요.");
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      alert("5MB 이하의 이미지만 선택할 수 있어요.");
      return;
    }
    setProfileImageUrl(URL.createObjectURL(file));
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSave || updateMeMutation.isPending) return;

    // 프로필 이미지는 아직 API가 없어서 기존처럼 화면용 store에만 저장해요
    const saveImageAndLeave = () => {
      updateProfile({ nickname: trimmedNickname, profileImageUrl });
      router.push("/me");
    };

    if (!isNicknameChanged) {
      saveImageAndLeave();
      alert("변경사항을 저장했어요.");
      return;
    }

    // 닉네임은 내 정보 수정 API로 보내고, 성공하면 setQueryData로 캐시를 바로 갱신해요
    updateMeMutation.mutate({ nickname: trimmedNickname }, { onSuccess: saveImageAndLeave });
  };

  const handleWithdraw = () => {
    // 8주차에서 회원 탈퇴 API를 연결해요
    alert("회원 탈퇴는 API 연동 후 사용할 수 있어요.");
  };

  return (
    <main className="mx-auto flex w-[1280px] flex-1 flex-col pt-12 pb-10">
      <form onSubmit={handleSubmit} noValidate>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-[32px] leading-10 font-bold tracking-tight">내 정보 수정</h1>
            <p className="mt-2 text-sm text-fg-secondary">닉네임과 프로필 이미지만 변경할 수 있어요.</p>
          </div>
          <button
            type="submit"
            disabled={!canSave || updateMeMutation.isPending}
            className="h-10 rounded-lg bg-action px-4 text-sm font-semibold text-white hover:bg-action-hover active:bg-action-pressed disabled:bg-action-disabled"
          >
            {updateMeMutation.isPending ? "저장 중" : "변경사항 저장"}
          </button>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-8">
          <div className="flex flex-col items-center pt-4">
            <div className="relative">
              <ProfileAvatar imageUrl={profileImageUrl} />
              <button
                type="button"
                aria-label="프로필 이미지 변경"
                onClick={() => fileInputRef.current?.click()}
                className="absolute right-0 bottom-0 flex size-7 items-center justify-center rounded-full border-2 border-page bg-fg text-white hover:bg-fg/85"
              >
                <Icon name="edit" className="size-3.5" />
              </button>
              <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={handleChangeImage} />
            </div>
            <p className="mt-3 text-sm font-semibold">프로필 이미지</p>
            <p className="mt-1 text-xs text-fg-tertiary">선택 사항 · 최대 5MB</p>
          </div>

          <div className="flex flex-col gap-5">
            <TextField
              label="닉네임"
              placeholder="2~12자"
              value={nickname}
              disabled={nicknameCheck.isChecking}
              onChange={(event) => handleChangeNickname(event.target.value)}
              isError={showNicknameError}
              message={showNicknameError ? "닉네임은 2~12자로 입력해 주세요." : undefined}
              action={
                <FieldActionButton
                  disabled={!isNicknameValid || !isNicknameChanged || nicknameCheck.isChecking}
                  onClick={handleCheckNickname}
                >
                  {nicknameCheck.isChecking ? "확인 중" : "중복 확인"}
                </FieldActionButton>
              }
            />
            <TextField label="이메일" type="email" value={currentEmail} disabled />
          </div>
        </div>
      </form>

      <section className="mt-auto flex items-center justify-between rounded-lg border border-danger/40 bg-danger/5 px-6 py-5">
        <div>
          <h2 className="text-sm font-bold text-danger">회원 탈퇴</h2>
          <p className="mt-1 text-xs text-danger/80">
            탈퇴하면 작성한 평점, 후기와 즐겨찾기가 모두 삭제되며 복구할 수 없습니다.
          </p>
        </div>
        <button
          type="button"
          onClick={handleWithdraw}
          className="h-10 rounded-lg border border-danger bg-surface px-4 text-sm font-semibold text-danger hover:bg-danger/5"
        >
          회원 탈퇴
        </button>
      </section>
    </main>
  );
}
