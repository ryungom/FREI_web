import type { Actor } from '@/types/actor';
import type { ProductionCode } from '@/types/production';

// 배우 페이지 목록 — 여기만 수정하면 쓰기 페이지와 확인 페이지(/confirmPath)가 함께 생성됨
//   쓰기 페이지 주소: 작품 basePath + /id (01: /giro, 02: /02/summer) — constants/productions.ts
//   id 는 작품이 달라도 겹치면 안 됨 (basic_data.actor_id 로 저장·조회)
// 이미지 규칙 (public/actors/):
//   - 쓰기 페이지 상단 이미지: /actors/{id}-port.jpg
//   - 전송 완료 팝업 이미지:   /actors/{id}-cha.png
// 확인 페이지에 메세지가 보이려면 basic_data.sql 공개 조회 정책의 actor_id 목록에도 추가해야 함
export const ACTORS: Actor[] = [
  {
    production: '01',
    id: 'swimmer',
    name: '수영선수',
    cast: '니다',
    confirmPath: 'xZqDOM',
  }, // 수영선수 확인 페이지
  {
    production: '01',
    id: 'teacher',
    name: '교사',
    cast: '추추',
    confirmPath: 'bWgWDI',
  }, // 교사 확인 페이지
  {
    production: '01',
    id: 'dragqueen',
    name: '드랙퀸',
    cast: '소보로',
    confirmPath: 'ScTYtx',
  }, // 드랙퀸 확인 페이지
  {
    production: '01',
    id: 'papa',
    name: '사장',
    cast: '탓짱',
    confirmPath: 'SUkCFX',
  }, // 사장 확인 페이지
  {
    production: '01',
    id: 'giro',
    name: '기로',
    cast: '맹구',
    confirmPath: 'ChiQxF',
  }, // 기로 확인 페이지
  {
    production: '01',
    id: 'coach',
    name: '코치',
    cast: '고가을',
    confirmPath: 'MtgDbo',
  }, // 코치 확인 페이지
  {
    production: '01',
    id: 'student',
    name: '제자',
    cast: '동건',
    confirmPath: 'VXUFKb',
  }, // 제자 확인 페이지
  {
    production: '01',
    id: 'friend',
    name: '친구',
    cast: '라이노',
    confirmPath: 'THMpKf',
  }, // 친구 확인 페이지
  {
    production: '01',
    id: 'son',
    name: '아들',
    cast: '리태',
    confirmPath: 'WovFtl',
  }, // 아들 확인 페이지
  // 공연관람평 확인 페이지 (CAST 없음)
  {
    production: '01',
    id: 'review',
    name: '공연관람평',
    cast: '',
    confirmPath: 'ZAFfsQ',
  },

  // ── 02: 주찬이 살피는 미련한 중생들 ── (쓰기 페이지 /02/{id})
  // TODO: name(배역), cast(배우 이름) 입력
  {
    production: '02',
    id: 'purem',
    name: '푸름',
    cast: '푸름',
    confirmPath: 'PNOeVc',
  }, // purem 확인 페이지
  {
    production: '02',
    id: 'san',
    name: '산이',
    cast: '이산',
    confirmPath: 'VaqhtE',
  }, // san 확인 페이지
  {
    production: '02',
    id: 'juchan',
    name: '주찬',
    cast: '주찬',
    confirmPath: 'ZMdpLH',
  }, // juchan 확인 페이지
  {
    production: '02',
    id: 'summer',
    name: '썸머',
    cast: '썸머',
    confirmPath: 'BQkLDW',
  }, // summer 확인 페이지
  {
    production: '02',
    id: 'siwoo',
    name: '시우',
    cast: '시우',
    confirmPath: 'eqlVIZ',
  }, // siwoo 확인 페이지

  {
    production: '02',
    id: 'review',
    name: '공연관람평',
    cast: '',
    confirmPath: 'TFfeFe',
  },
  // 공연관람평 확인 페이지 (CAST 없음)
];

// 작품별 배우 목록
export const getActors = (code: ProductionCode) =>
  ACTORS.filter((actor) => actor.production === code);
