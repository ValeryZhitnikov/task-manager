import { z } from 'zod';

export const signUpSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(3, 'Имя должно содержать минимум 3 символа')
      .max(30, 'Имя должно содержать максимум 30 символов')
      .regex(
        /^[a-zA-Z0-9_]+$/,
        'Допустимы только латинские буквы, цифры и нижнее подчёркивание',
      ),

    email: z.string().trim().pipe(z.email('Некорректный Email')),

    password: z.string(),

    confirmPassword: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.password.length < 8) {
      ctx.addIssue({
        code: 'custom',
        path: ['password'],
        message: 'Минимум 8 символов',
      });
    }

    if (new TextEncoder().encode(data.password).length > 72) {
      ctx.addIssue({
        code: 'custom',
        path: ['password'],
        message: 'Пароль слишком длинный',
      });
    }

    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: 'custom',
        path: ['confirmPassword'],
        message: 'Пароли не совпадают',
      });
    }
  });

export type SignUpFormValues = z.infer<typeof signUpSchema>;
