/**
 * 평점 목록 API(GET /members/{memberId}/ratings)는 memberId가 필요한데,
 * 로그인과 내 정보 응답에는 memberId가 없어요. 서버가 토큰의 sub에 memberId를 넣어 주므로 거기서 읽어요.
 * 토큰을 검증하는 게 아니라 화면에서 쓸 값만 꺼내는 것이고, 진짜 검증은 서버가 해요.
 */
export function getMemberIdFromToken(accessToken: string | null): number | null {
  if (!accessToken) return null;

  try {
    const payload = accessToken.split(".")[1];
    // base64url → base64로 바꾼 뒤 디코딩해요
    const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    const memberId = Number((JSON.parse(json) as { sub?: string }).sub);
    return Number.isInteger(memberId) && memberId > 0 ? memberId : null;
  } catch {
    return null;
  }
}
