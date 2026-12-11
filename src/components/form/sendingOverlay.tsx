interface SendingOverlayProps {
  open: boolean;
}

// 전송 중 화면 전체를 덮는 dimmed 오버레이 (모션은 추후 추가)
export default function SendingOverlay({ open }: SendingOverlayProps) {
  if (!open) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
    >
      <p className="text-white text-lg">전송중입니다</p>
    </div>
  );
}
