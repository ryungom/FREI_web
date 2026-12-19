import type { Actor } from '@/types/actor';
import type { Production, ProductionCode } from '@/types/production';

// 작품별 설정 — 마감/안내 팝업은 여기서 작품마다 true/false 로 수정 후 배포
// 새 작품 추가 시: types/production.ts 의 ProductionCode 에도 코드 추가
export const PRODUCTIONS: Record<ProductionCode, Production> = {
  // 01: 드림스 컴트루 클럽 (주소는 기존 그대로 /giro, /ChiQxF ...)
  '01': {
    code: '01',
    title: '드림스 컴트루 클럽',
    engTit: 'DREAMS COME TRUE CLUB',
    basePath: '',
    writeClosed: true,
    noticeEnabled: false,
    deadlineLabel: '12월 14일 23시 59분',
  },
  // 02: 주찬이 살피는 미련한 중생들 (쓰기 페이지 /02/{id}, 작품 홈 /02)
  '02': {
    code: '02',
    title: '주찬이 살피는 미련한 중생들',
    engTit: 'J.S.M.S',
    basePath: '/02',
    writeClosed: false,
    noticeEnabled: false,
    deadlineLabel: '', // TODO: 마감 일시 정해지면 입력 (예: '1월 31일 23시 59분')
  },
};

export const PRODUCTION_CODES = Object.keys(PRODUCTIONS) as ProductionCode[];

export const isProductionCode = (value: unknown): value is ProductionCode =>
  typeof value === 'string' && value in PRODUCTIONS;

// 작품 홈 주소 (01 → '/', 02 → '/02')
export const getProductionHome = (code: ProductionCode) =>
  PRODUCTIONS[code].basePath || '/';

// 상단 로고 이미지 (public/): 01 → /title.png (기존 파일), 02 → /title-02.png ...
export const getProductionLogo = (code: ProductionCode) =>
  code === '01' ? '/title.png' : `/title-${code}.png`;

// 배우 쓰기 페이지 주소 (01: /giro, 02: /02/summer)
export const getWritePath = (actor: Actor) =>
  `${PRODUCTIONS[actor.production].basePath}/${actor.id}`;

// 배우 이미지 파일명 앞부분 (public/actors/{이 값}-port.jpg, -cha.png)
//   01 작품은 id 그대로 (review → review-port.jpg)
//   01 외 작품의 review 는 작품 코드를 붙여 구분 (02 review → review-02-port.jpg)
export const getActorImageId = (actor: Actor) =>
  actor.id === 'review' && actor.production !== '01'
    ? `review-${actor.production}`
    : actor.id;
