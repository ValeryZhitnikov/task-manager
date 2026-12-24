import type { TaskStatus } from './task.types';

export const TASK_STATUS_OPTIONS: {
  value: TaskStatus;
  label: string;
  variant: 'secondary' | 'default' | 'outline';
}[] = [
  {
    value: 'new',
    label: 'Новая',
    variant: 'secondary',
  },
  {
    value: 'in_progress',
    label: 'В работе',
    variant: 'default',
  },
  {
    value: 'completed',
    label: 'Завершена',
    variant: 'outline',
  },
];
