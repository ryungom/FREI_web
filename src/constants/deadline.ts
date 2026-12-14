// ── 직접 수정 후 다시 배포해야 반영되는 스위치 ─────────────────────

// 메세지 작성 마감 여부 (true: 마감 → 전송 막음 / false: 작성 가능)
// 시간과 무관하게 이 값으로만 판단
export const WRITE_CLOSED = false;

// 배우 쓰기 페이지 진입 시 안내 팝업 표시 여부 (true: 표시 / false: 숨김)
// WRITE_CLOSED 가 true 면 이 값과 무관하게 종료 팝업이 항상 뜸
export const NOTICE_ENABLED = false;

// ────────────────────────────────────────────────────────────────

// 안내 팝업에 표시하는 마감 문구 (표시용일 뿐, 실제 차단은 WRITE_CLOSED)
export const WRITE_DEADLINE_LABEL = '12월 14일 23시 59분';

export const WRITE_CLOSED_MESSAGE = '메세지 작성 기간이 종료되었습니다.';

// 마감 여부 (basicForm 전송 차단, 안내 팝업 문구에서 사용)
export const isWriteClosed = () => WRITE_CLOSED;
