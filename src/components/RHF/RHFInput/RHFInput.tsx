import { Input } from '@/components/ui';
import { Controller, useFormContext, type FieldValues } from 'react-hook-form';
import type { RHFInputProps } from './RHFInput.types';

export const RHFInput = <T extends FieldValues>({
  name,
  hasError,
  ...props
}: RHFInputProps<T>) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <Input
          {...field}
          data-empty={!field.value}
          data-error={hasError}
          value={field.value ?? ''}
          {...props}
        />
      )}
    />
  );
};
