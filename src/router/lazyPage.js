import { lazy } from 'react';

// 재배포 후에는 페이지 파일 이름이 바뀌어, 열어 둔 화면에서 이동하면 이전 파일을 못 찾는다.
// 이때 한 번만 새로고침해 새 파일을 받는다. (계속 실패하면 새로고침을 반복하지 않고 에러를 낸다)
export const RELOAD_KEY = 'pageReloadedAfterChunkError';

export function lazyPage(load) {
  return lazy(() =>
    load()
      .then((module) => {
        try { sessionStorage.removeItem(RELOAD_KEY); } catch { /* 저장소 사용 불가 시 무시 */ }
        return module;
      })
      .catch((error) => {
        let reloaded = true;
        try {
          reloaded = sessionStorage.getItem(RELOAD_KEY) === '1';
          if (!reloaded) sessionStorage.setItem(RELOAD_KEY, '1');
        } catch { /* 저장소 사용 불가 시 새로고침하지 않음 */ }

        if (reloaded) throw error;
        window.location.reload();
        return new Promise(() => {});
      })
  );
}
