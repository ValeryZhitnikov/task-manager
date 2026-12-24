import { z } from 'zod';

export const createTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(10, 'Название должно содержать минимум 10 символов'),

  description: z
    .string()
    .trim()
    .min(10, 'Описание должно содержать минимум 10 символов'),

  category: z.number().int().positive().optional(),
});

export type CreateTaskFormValues = z.infer<typeof createTaskSchema>;
