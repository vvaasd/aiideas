import { z } from 'astro/zod';

export const registrationSchema = z.object({
  fullName: z.string(),
  birthdate: z.string(),
  email: z.string(),
  link: z.string(),
  institute: z.string().optional(),
  oragization: z.string().optional(),
  policy: z.literal(true, {
    errorMap: () => ({ message: 'Необходимо согласие' }),
  }),
});
