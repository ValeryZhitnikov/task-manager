import { z } from 'zod';

export const signInSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, 'Введите имя пользователя или Email')
    .max(255, 'Слишком длинное значение'),

  password: z
    .string()
    .min(1, 'Введите пароль')
    .max(72, 'Пароль слишком длинный'),
});

export type SignInFormValues = z.infer<typeof signInSchema>;
