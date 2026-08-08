// import styles from './registrationForm.module.css';
import { registrationSchema } from './registrationForm.validation';
import type { RegistrationFormData } from './registrationForm.types';
import { cn } from '@/lib';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Label, Button, AnchorButton } from '@/components/ui';
import { RHFCheckbox, RHFInput, RHFInputDate } from '@/components/RHF';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

type RegistrationFormProps = React.HTMLAttributes<HTMLFormElement>;

export const RegistrationForm = ({
  className,
  ...props
}: RegistrationFormProps) => {
  const methods = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    mode: 'onSubmit',
    criteriaMode: 'all',
    shouldUseNativeValidation: false,
    shouldUnregister: true,
    shouldFocusError: true,
  });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting, errors },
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
      ym(106946870, 'reachGoal', 'success_submission');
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
        className={cn('max-desktop:max-w-full max-w-[288px]', className)}
        onSubmit={handleSubmit(onSubmit, onValidationError)}
        {...props}>
        <div className="flex flex-col gap-2">
          <RHFInput<RegistrationFormData>
            name="fullName"
            placeholder="ФИО*"
            hasError={Boolean(errors.fullName)}
          />
          <div className="group relative">
            <RHFInputDate<RegistrationFormData>
              name="birthdate"
              placeholder="Дата рождения*"
              hasError={Boolean(errors.birthdate)}
            />
          </div>
          <RHFInput<RegistrationFormData>
            name="email"
            placeholder="Email*"
            hasError={Boolean(errors.email)}
          />
          <RHFInput<RegistrationFormData>
            name="link"
            placeholder="Ссылка Telegram\ВК*"
            hasError={Boolean(errors.email)}
          />
          <RHFInput<RegistrationFormData>
            name="institute"
            placeholder="Образовательное учреждение"
            hasError={Boolean(errors.institute)}
          />
          <RHFInput<RegistrationFormData>
            name="oragization"
            placeholder="Название организации"
            hasError={Boolean(errors.oragization)}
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
          <RHFCheckbox<RegistrationFormData>
            name="policy"
            hasError={Boolean(errors.policy)}
          />
          <div>
            Я подтверждаю, что я согласен
            <br />
            с&nbsp;
            <AnchorButton
              variant="link"
              href="/policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] underline"
              size={'none'}>
              Политикой обработки персональных данных
            </AnchorButton>{' '}
            и&nbsp;даю согласие на&nbsp;обработку персональных данных
          </div>
        </Label>
      </form>
    </FormProvider>
  );
};
