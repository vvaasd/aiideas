import { Input } from '@/components/ui';
import { Controller, useFormContext, type FieldValues } from 'react-hook-form';
import type { RHFInputDateProps } from './RHFInputDate.types';
import { Calendar } from 'lucide-react';

export const RHFInputDate = <T extends FieldValues>({
  name,
  hasError,
  ...props
}: RHFInputDateProps<T>) => {
  const { control } = useFormContext();

  return (
    <>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Input
            type="date"
            {...field}
            data-empty={!field.value}
            data-error={hasError}
            value={field.value ?? ''}
            {...props}
          />
        )}
      />
      <Calendar className="text-muted group-hover:text-primary pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 cursor-pointer transition-colors" />
    </>
  );
};
