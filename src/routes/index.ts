import { createElement, type ReactNode } from 'react';
import { ACTORS } from '@/constants/actors';
import { PRODUCTIONS, getWritePath } from '@/constants/productions';
import ActorPage from '@/pages/actorPage';
import ActorConfirm from '@/pages/actorConfirm';
import ProductionHome from '@/pages/productionHome';

interface PageRoute {
  path: string;
  element: ReactNode;
}

// 배우 페이지는 constants/actors.ts 목록에서 자동 생성
//   - 쓰기 페이지:   /{id} (01), /02/{id} (02)
//   - 확인 페이지:   /{confirmPath} (예: /ChiQxF) — confirmPath 가 있는 배우만, 작품 구분 없이 최상위
// 작품 홈: basePath 가 있는 작품만 (02 → /02). 01 홈은 App.tsx 의 index('/')
// 배우와 무관한 페이지는 아래 배열에 { path, element } 로 추가
export const PAGE_ROUTES: PageRoute[] = [
  ...Object.values(PRODUCTIONS).flatMap((production) =>
    production.basePath
      ? [
          {
            path: production.basePath.replace(/^\//, ''),
            element: createElement(ProductionHome, {
              code: production.code,
              key: production.code,
            }),
          },
        ]
      : []
  ),
  ...ACTORS.map((actor) => ({
    path: getWritePath(actor).replace(/^\//, ''),
    // key: 배우 페이지 간 이동 시 같은 컴포넌트가 재사용되어 입력값이 남지 않도록 새로 마운트
    // (작품이 달라도 id 가 같을 수 있어 작품 코드까지 포함 — 예: 01-review, 02-review)
    element: createElement(ActorPage, {
      actor,
      key: `${actor.production}-${actor.id}`,
    }),
  })),
  ...ACTORS.flatMap((actor) =>
    actor.confirmPath
      ? [
          {
            path: actor.confirmPath,
            element: createElement(ActorConfirm, {
              actor,
              key: `${actor.production}-${actor.id}`,
            }),
          },
        ]
      : []
  ),
];
