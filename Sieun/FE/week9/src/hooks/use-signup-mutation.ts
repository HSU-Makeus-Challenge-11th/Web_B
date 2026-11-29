import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { HTTPError } from "ky";
import { signup } from "../api/members/signup";

/** 서버가 보낸 실패 메시지(ApiResponse.message)가 있으면 그걸 보여 줘요. */
function getSignupErrorMessage(error: unknown) {
  if (error instanceof HTTPError) {
    const data = error.data as { message?: string } | undefined;
    if (data?.message) return data.message;
  }
  return "회원가입에 실패했어요. 다시 시도해 주세요.";
}

export function useSignupMutation() {
  const router = useRouter();

  return useMutation({
    mutationFn: signup,
    // 7주차 try 안의 성공 처리
    onSuccess: (response) => {
      alert(response.message);
      router.push("/login");
    },
    // 7주차 catch 안의 실패 처리. 입력값은 그대로 두어 다시 요청할 수 있어요
    onError: (error) => {
      alert(getSignupErrorMessage(error));
    },
  });
}
