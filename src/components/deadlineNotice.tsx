import { useState } from 'react';
import Popup from '@/components/Popup';
import { isWriteClosed, WRITE_CLOSED_MESSAGE } from '@/constants/deadline';
import { getProductionHome, PRODUCTIONS } from '@/constants/productions';
import { useGoBack } from '@/hooks/useGoBack';
import type { ProductionCode } from '@/types/production';

// 배우 쓰기 페이지 진입 시 작성 마감 안내 팝업 (작품별)
// 표시 여부는 constants/productions.ts 의 해당 작품 noticeEnabled / writeClosed
export default function DeadlineNotice({ code }: { code: ProductionCode }) {
  const production = PRODUCTIONS[code];
  const [dismissed, setDismissed] = useState(false);
  // 진입 시점에 마감 여부 고정 (팝업 문구용)
  const [closed] = useState(() => isWriteClosed(code));
  const goBack = useGoBack(getProductionHome(code));

  return (
    <Popup
      // 마감(writeClosed)이면 noticeEnabled 와 무관하게 항상 종료 팝업 표시
      open={closed || (production.noticeEnabled && !dismissed)}
      // 마감 후에는 닫기 대신 뒤로가기 버튼만
      confirmText={closed ? '뒤로가기' : '확인'}
      onConfirm={closed ? goBack : () => setDismissed(true)}
    >
      {closed ? (
        <p className="text-center py-6 text-lg">{WRITE_CLOSED_MESSAGE}</p>
      ) : (
        <p className="text-center py-6 text-lg">
          '{production.title}' 멤버에게, <br />
          그리고 공연후기로 남기는 메세지는 <br />
          <span className="font-semibold text-red-600 text-xl">
            오늘({production.deadlineLabel})<br />
          </span>
          까지 작성 가능합니다.
        </p>
      )}
    </Popup>
  );
}
