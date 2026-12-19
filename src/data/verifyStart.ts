/**
 * 첫 진입 = 학교 인증 (2026-12-19)
 * 앱 주소로 처음 들어오면 학교 인증부터 보여 주고, 한 번 인증하면 이 브라우저에 기억해서 다음부터는 홈으로 바로 갑니다.
 * 링크로 특정 화면(#/item/… 등)에 바로 들어오면 그대로 둡니다.
 */
const KEY = '4x8-school-verified';

function read(): boolean {
  try {
    return window.localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

/** 인증 완료 시 기억 */
export function rememberVerified() {
  try {
    window.localStorage.setItem(KEY, '1');
  } catch {
    // 저장이 막힌 브라우저에서는 기억하지 않음
  }
  startedAtVerify = false;
}

/** 이번 접속이 인증 화면에서 시작했는지 (첫 화면 뒤로가기 숨김에 씀) */
export let startedAtVerify = false;

/** 앱을 그리기 전에 한 번 호출: 주소만 쳐서 들어왔고 아직 인증 전이면 인증 화면으로 */
export function routeFirstVisit() {
  const hash = window.location.hash;
  const atRoot = hash === '' || hash === '#' || hash === '#/';
  if (atRoot && !read()) {
    startedAtVerify = true;
    window.location.replace('#/verify');
  }
}
