import { z } from 'zod';

export const editTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(10, 'Название должно содержать минимум 10 символов'),

  description: z
    .string()
    .trim()
    .min(10, 'Описание должно содержать минимум 10 символов'),

  status: z.enum(['new', 'in_progress', 'completed']),

  category: z.number().int().positive().nullable().optional(),
});

export type EditTaskFormValues = z.infer<typeof editTaskSchema>;
