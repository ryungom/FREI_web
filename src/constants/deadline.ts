// 메세지 작성 마감 시각 (한국 시간 기준, 방문자 기기 시간대와 무관)
// 바꿀 때는 supabase/policies/basic_data.sql 의 insert 정책 시각도 같이 수정
export const WRITE_DEADLINE = new Date('2026-12-14T23:59:59+09:00');

// 팝업 표시용 문구
export const WRITE_DEADLINE_LABEL = '12월 14일 23시 59분';

export const WRITE_CLOSED_MESSAGE = '메세지 작성 기간이 종료되었습니다.';

// 지금이 마감 시각을 지났는지
export const isWriteClosed = () => Date.now() > WRITE_DEADLINE.getTime();
