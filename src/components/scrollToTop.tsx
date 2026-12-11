import { useEffect } from 'react';
import { useLocation } from 'react-router';

// 페이지(경로)가 바뀔 때마다 스크롤을 맨 위(top: 0)로 초기화
// BrowserRouter 는 이전 페이지의 스크롤 위치를 그대로 유지하므로 직접 처리
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
