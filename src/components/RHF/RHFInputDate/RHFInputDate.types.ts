import type { RHFElementProps } from '@/types';

export type RHFInputDateProps<T> = React.ComponentProps<'input'> &
  RHFElementProps<T>;
