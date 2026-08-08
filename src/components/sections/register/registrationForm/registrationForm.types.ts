import type { z } from 'astro/zod';
import type { registrationSchema } from './registrationForm.validation';

export type RegistrationFormData = z.infer<typeof registrationSchema>;
