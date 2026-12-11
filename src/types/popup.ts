import type { ReactNode } from 'react';

export interface PopupProps {
  open: boolean;
  title?: string;
  children: ReactNode;
  confirmText?: string;
  cancelText?: string;
  // 넘기지 않으면 버튼 없이 내용만 표시 (예: 전송중 안내)
  onConfirm?: () => void;
  // 넘기지 않으면 취소 버튼 없이 확인 버튼만 표시
  onCancel?: () => void;
}
