import { PRODUCTIONS } from '@/constants/productions';
import type { ProductionCode } from '@/types/production';

// 마감 / 안내 팝업 스위치는 작품별로 constants/productions.ts 에서 수정
// (writeClosed, noticeEnabled, deadlineLabel)

export const WRITE_CLOSED_MESSAGE = '메세지 작성 기간이 종료되었습니다.';

// 해당 작품이 마감되었는지 (basicForm 전송 차단, 안내 팝업에서 사용)
export const isWriteClosed = (code: ProductionCode) =>
  PRODUCTIONS[code].writeClosed;
