import type { ComponentProps, ReactNode } from 'react';

// 기본 <input> 속성(checked, onChange, disabled, id 등)은 그대로 전달 가능
export interface CheckboxProps extends Omit<ComponentProps<'input'>, 'type'> {
  label: ReactNode;
}
