// 로그인 토큰 저장·조회를 한 곳에서 관리한다.
// 토큰 키를 여러 파일에 문자열로 흩어 두면 키가 달라져 인증이 어긋날 수 있어서 이 파일만 쓴다.

export const AUTH_TOKEN_KEY = 'accessToken';
const USER_KEY = 'user';

// 예전 버전에서 쓰던 키. 남아 있으면 새 키로 한 번 옮기고 지운다.
const LEGACY_AUTH_TOKEN_KEY = 'moariAccessToken';

function migrateLegacyToken() {
  try {
    const legacyToken = localStorage.getItem(LEGACY_AUTH_TOKEN_KEY);
    if (!legacyToken) return;

    if (!localStorage.getItem(AUTH_TOKEN_KEY)) {
      localStorage.setItem(AUTH_TOKEN_KEY, legacyToken);
    }
    localStorage.removeItem(LEGACY_AUTH_TOKEN_KEY);
  } catch {
    // localStorage를 쓸 수 없는 환경(시크릿 모드 등)에서는 무시
  }
}

migrateLegacyToken();

export function getAuthToken() {
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

export function setAuthToken(token) {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
}

export function setLoginUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function removeAuthToken() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(LEGACY_AUTH_TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}
