// import styles from './registrationForm.module.css';
import { registrationSchema } from './registrationForm.validation';
import type { RegistrationFormData } from './registrationForm.types';
import { cn } from '@/lib';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Label, Button, AnchorButton } from '@/components/ui';
import { RHFCheckbox, RHFInput } from '@/components/RHF';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

type RegistrationFormProps = React.HTMLAttributes<HTMLFormElement>;

export const RegistrationForm = ({
  className,
  ...props
}: RegistrationFormProps) => {
  const methods = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: { fullName: '', email: '', phone: '' },
    mode: 'onSubmit',
    criteriaMode: 'all',
    shouldUseNativeValidation: false,
    shouldUnregister: true,
    shouldFocusError: true,
  });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = async (data: RegistrationFormData) => {
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain',
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Response not ok');
      }

      toast.success('Заявка успешно отправлена!');
      reset();
    } catch {
      toast.error('Ошибка сервера, попробуйте позже.');
    }
  };

  const onValidationError = () => {
    toast.error(
      'Введите ваше имя, подтвердите согласие и\u00A0укажите\u00A0хотя\u00A0бы\u00A0один\u00A0способ\u00A0связи.'
    );
  };

  return (
    <FormProvider {...methods}>
      <form
        className={cn('max-w-[288px]', className)}
        onSubmit={handleSubmit(onSubmit, (error) => {
          console.log(error);
          onValidationError();
        })}
        {...props}>
        <div className="flex flex-col gap-2">
          <RHFInput<RegistrationFormData> name="fullName" placeholder="ФИО" />
          <RHFInput<RegistrationFormData> name="email" placeholder="Email" />
          <RHFInput<RegistrationFormData>
            name="phone"
            placeholder="Номер телефона"
          />
        </div>
        <Button
          className="mt-6 h-12 w-full"
          type="submit"
          disabled={isSubmitting}>
          {!isSubmitting ? (
            'Присоединяйся'
          ) : (
            <Loader2 className="size-4 animate-spin" />
          )}
        </Button>
        <Label className="leading-sm text-muted mt-3 text-[10px] tracking-tight">
          <RHFCheckbox<RegistrationFormData> name="policy" />
          <div>
            Я подтверждаю, что я ознакомился
            <br />
            с&nbsp;
            <AnchorButton
              variant="link"
              href="https://ladderenjoyers.ru/policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] underline"
              size={'none'}>
              политикой конфиденциальности
            </AnchorButton>{' '}
            и&nbsp;даю согласие на&nbsp;обработку персональных данных
          </div>
        </Label>
      </form>
    </FormProvider>
  );
};
