import type { ComponentProps } from 'react';

export type ButtonType = 'button' | 'submit' | 'reset';

// 기본 <button> 속성(onClick, disabled, className 등)은 그대로 전달 가능
export interface ButtonsProps extends Omit<
  ComponentProps<'button'>,
  'type' | 'children'
> {
  text: string;
  type: ButtonType;
}
