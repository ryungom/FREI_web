import { useState } from 'react';
import Popup from '@/components/Popup';
import {
  isWriteClosed,
  NOTICE_ENABLED,
  WRITE_CLOSED_MESSAGE,
  WRITE_DEADLINE_LABEL,
} from '@/constants/deadline';
import { useGoBack } from '@/hooks/useGoBack';

// 배우 쓰기 페이지 진입 시 작성 마감 안내 팝업
// 표시 여부는 constants/deadline.ts 의 NOTICE_ENABLED (관리 방법은 추후 결정)
export default function DeadlineNotice() {
  const [dismissed, setDismissed] = useState(false);
  // 진입 시점에 마감 여부 고정 (팝업 문구용)
  const [closed] = useState(isWriteClosed);
  const goBack = useGoBack();

  return (
    <Popup
      // 마감(WRITE_CLOSED)이면 NOTICE_ENABLED 와 무관하게 항상 종료 팝업 표시
      open={closed || (NOTICE_ENABLED && !dismissed)}
      // 마감 후에는 닫기 대신 뒤로가기 버튼만
      confirmText={closed ? '뒤로가기' : '확인'}
      onConfirm={closed ? goBack : () => setDismissed(true)}
    >
      {closed ? (
        <p className="text-center py-6 text-lg">{WRITE_CLOSED_MESSAGE}</p>
      ) : (
        <p className="text-center py-6 text-lg">
          '드림스 컴 트루 클럽' 멤버에게, <br />
          그리고 공연후기로 남기는 메세지는 <br />
          <span className="font-semibold text-red-600 text-xl">
            오늘({WRITE_DEADLINE_LABEL})<br />
          </span>
          까지 작성 가능합니다.
        </p>
      )}
    </Popup>
  );
}
