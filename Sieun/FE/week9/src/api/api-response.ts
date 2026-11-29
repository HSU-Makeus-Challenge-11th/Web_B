import { HTTPError } from "ky";

/** 서버의 공통 응답 형식이에요. */
export interface ApiResponse<T> {
  isSuccess: boolean;
  code: string;
  message: string;
  result: T;
}

/** 서버가 보낸 실패 정보(code, message)를 꺼내요. */
export function getApiError(error: unknown) {
  if (error instanceof HTTPError) {
    const data = error.data as Partial<ApiResponse<unknown>> | undefined;
    return { status: error.response.status, code: data?.code, message: data?.message };
  }
  return { status: undefined, code: undefined, message: undefined };
}

/** 서버 메시지가 있으면 그걸, 없으면 기본 메시지를 돌려줘요. */
export function getApiErrorMessage(error: unknown, fallback: string) {
  return getApiError(error).message ?? fallback;
}
