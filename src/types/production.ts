// 작품(프로덕션) 코드 — basic_data.production_code 에 저장되는 값
export type ProductionCode = '01' | '02';

// 작품별 설정 (constants/productions.ts)
export interface Production {
  code: ProductionCode;
  title: string; // 작품명 (관리자 메뉴, 안내 팝업 문구)
  // 쓰기 페이지 주소 앞부분 + 작품 홈 주소 ('' 이면 홈은 '/', 쓰기 페이지는 /{id})
  engTit: string;
  basePath: string;
  // ── 직접 수정 후 다시 배포해야 반영되는 스위치 ──
  writeClosed: boolean; // true: 마감 → 전송 막음 + 진입 시 종료 팝업
  noticeEnabled: boolean; // true: 진입 시 마감 안내 팝업 (writeClosed 면 무시)
  deadlineLabel: string; // 안내 팝업에 표시하는 마감 문구 (표시용)
}
