import { z } from 'astro/zod';

export const registrationSchema = z
  .object({
    fullName: z.string().min(1, 'Заполните поле'),
    email: z.string(),
    phone: z.string(),
    policy: z.literal(true, {
      errorMap: () => ({ message: 'Необходимо согласие' }),
    }),
  })
  .refine((data) => data.email.length > 0 || data.phone.length > 0, {
    message: 'Укажите хотя бы один способ связи (email или телефон)',
    path: ['email'],
  });
