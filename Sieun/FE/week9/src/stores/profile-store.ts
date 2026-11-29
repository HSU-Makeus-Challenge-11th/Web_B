import { create } from "zustand";

interface Profile {
  nickname: string;
  email: string;
  /** 선택한 이미지의 미리보기 URL. 없으면 기본 아이콘을 보여 줘요. */
  profileImageUrl: string | null;
}

interface ProfileStore {
  profile: Profile;
  updateProfile: (changes: Pick<Profile, "nickname" | "profileImageUrl">) => void;
}

// 내 정보 조회와 수정 API는 8주차에 연결해요. 지금은 화면 확인용 임시 데이터예요.
export const useProfileStore = create<ProfileStore>()((set) => ({
  profile: {
    nickname: "수현",
    email: "noco@umc.com",
    profileImageUrl: null,
  },
  updateProfile: (changes) => set((state) => ({ profile: { ...state.profile, ...changes } })),
}));
