import { createElement, type ReactNode } from 'react';
import { ACTORS } from '@/constants/actors';
import ActorPage from '@/pages/actorPage';
import ActorConfirm from '@/pages/actorConfirm';

interface PageRoute {
  path: string;
  element: ReactNode;
}

// 배우 페이지는 constants/actors.ts 목록에서 자동 생성
//   - 쓰기 페이지:   /{id}          (예: /giro)
//   - 확인 페이지:   /{confirmPath} (예: /ChiQxF) — confirmPath 가 있는 배우만
// 배우와 무관한 페이지는 아래 배열에 { path, element } 로 추가
export const PAGE_ROUTES: PageRoute[] = [
  ...ACTORS.map((actor) => ({
    path: actor.id,
    // key: 배우 페이지 간 이동 시 같은 컴포넌트가 재사용되어 입력값이 남지 않도록 새로 마운트
    element: createElement(ActorPage, { actor, key: actor.id }),
  })),
  ...ACTORS.flatMap((actor) =>
    actor.confirmPath
      ? [
          {
            path: actor.confirmPath,
            element: createElement(ActorConfirm, { actor, key: actor.id }),
          },
        ]
      : []
  ),
];
