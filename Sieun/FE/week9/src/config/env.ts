// Vite의 import.meta.env.VITE_* 대신 Next.js의 process.env.NEXT_PUBLIC_*를 써요.
// NEXT_PUBLIC_로 시작하는 값만 브라우저 코드에 포함되고, 빌드할 때 글자 그대로 바뀌어 들어가요.
// 그래서 process.env[name]처럼 동적으로 읽지 않고 이름을 직접 적어야 해요.
const tmdbApiBaseUrl = process.env.NEXT_PUBLIC_TMDB_API_BASE_URL;
const tmdbAccessToken = process.env.NEXT_PUBLIC_TMDB_ACCESS_TOKEN;

if (!tmdbApiBaseUrl || !tmdbAccessToken) {
  throw new Error("TMDB 환경 변수가 필요해요.");
}

export const env = {
  tmdbApiBaseUrl,
  tmdbAccessToken,
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "",
};
