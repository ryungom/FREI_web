import { useNavigate } from 'react-router';

// 뒤로가기: 사이트 안에서 이동해 온 경우 이전 페이지로,
// 링크로 바로 들어와 이전 기록이 없으면(idx 0) fallback(기본 홈 '/')으로
export function useGoBack(fallback = '/') {
  const navigate = useNavigate();
  return () => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) navigate(-1);
    else navigate(fallback, { replace: true });
  };
}
