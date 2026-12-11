import type { CheckboxProps } from '@/types/checkbox';
import { cn } from '@/utils/styles';

// 재사용 체크박스: label + 일반 <input> 속성 전달
export default function Checkbox({ label, className, ...rest }: CheckboxProps) {
  return (
    <label className={cn('flex items-center gap-2 cursor-pointer', className)}>
      <input type="checkbox" {...rest} />
      <span>{label}</span>
    </label>
  );
}
