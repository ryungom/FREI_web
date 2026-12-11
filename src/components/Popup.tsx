import { useEffect } from 'react';
import Buttons from '@/components/Buttons';
import type { PopupProps } from '@/types/popup';

// 재사용 팝업: open 일 때 배경 dimmed + 가운데 팝업 표시
// 폼 안에서 써도 전송/초기화되지 않도록 버튼은 모두 type="button"
export default function Popup({
  open,
  children,
  confirmText = '동의',
  cancelText = '동의하지 않음',
  onConfirm,
  onCancel,
}: PopupProps) {
  // 팝업이 열려 있는 동안 뒤쪽 페이지(body) 스크롤 잠금 → 팝업 내부만 스크롤
  // 닫히면 열기 전 값으로 복구 (팝업이 연달아 열려도 원래 값으로 돌아감)
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 animate-fade-in">
      <div
        role="dialog"
        aria-modal="true"
        className="flex flex-col w-[90%] max-w-md rounded-xl bg-white p-6 animate-popup-up"
      >
        <div>{children}</div>
        {onConfirm && (
          <div className="flex gap-3 justify-center">
            {onCancel && (
              <Buttons type="button" text={cancelText} onClick={onCancel} />
            )}
            <Buttons
              type="button"
              text={confirmText}
              onClick={onConfirm}
              className="bg-[#141F3F] text-white"
            />
          </div>
        )}
      </div>
    </div>
  );
}
