import * as React from 'react';

import { cn } from '@/lib/index';

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'data-[empty=true]:data-[error=true]:border-destructive! focus:border-primary not-placeholder-shown:border-primary hover:border-primary file:text-foreground placeholder:text-muted selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-muted [[type=date]]:data-[empty=true]:text-muted [[type=date]]:data-[empty=true]:border-muted [[type=date]]:hover:border-primary! w-full min-w-0 rounded-full border bg-transparent px-4 py-2.5 text-base transition-[color,border-color] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0 [[type=date]]:cursor-pointer',
        'focus:border-primary',
        'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
        className
      )}
      {...props}
    />
  );
}

export { Input };
