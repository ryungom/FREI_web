import type { ButtonType, ButtonsProps } from '@/types/buttons';
import { cn } from '@/utils/styles';

// 모든 버튼 공통 스타일
const BASE_STYLE =
  'w-[135px] min-h-[40px] text-xl font-bold rounded-[10px] flex justify-center items-center cursor-pointer';

// type 별 스타일 분기 (직접 지정)
const TYPE_STYLES: Record<ButtonType, string> = {
  button: 'bg-white border border-[#141F3F]',
  submit: 'bg-[#141F3F] text-white',
  reset: 'bg-white border border-[#141F3F]',
};

// 재사용 버튼: text, type 필수 + 일반 <button> 속성 전달
// className 을 넘기면 기본 스타일 뒤에 병합 (tailwind-merge 로 충돌 시 className 우선)
export default function Buttons({
  text,
  type,
  className,
  ...rest
}: ButtonsProps) {
  return (
    <button
      type={type}
      className={cn(BASE_STYLE, TYPE_STYLES[type], className, ``)}
      {...rest}
    >
      {text}
    </button>
  );
}
