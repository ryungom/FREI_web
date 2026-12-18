import { useLocation } from 'react-router';
import { ACTORS } from '@/constants/actors';
import { isProductionCode, PRODUCTIONS } from '@/constants/productions';
import type { ProductionCode } from '@/types/production';

// 현재 주소의 첫 번째 경로 조각으로 작품 코드 판단
//   /02, /02/summer          → '02' (작품 basePath)
//   /BQkLDW (확인 페이지)     → 해당 배우의 작품 ('02')
//   /giro, /ChiQxF, / 등 나머지 → '01'
export function useCurrentProduction(): ProductionCode {
  const { pathname } = useLocation();
  const first = pathname.split('/')[1] ?? '';

  if (isProductionCode(first) && PRODUCTIONS[first].basePath === `/${first}`) {
    return first;
  }

  // React Router 경로 매칭이 대소문자 무시라 비교도 대소문자 무시
  const segment = first.toLowerCase();
  const actor = ACTORS.find(
    (item) =>
      item.confirmPath?.toLowerCase() === segment ||
      (!PRODUCTIONS[item.production].basePath && item.id === segment)
  );
  return actor?.production ?? '01';
}
