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
