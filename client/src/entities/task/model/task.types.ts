import type { TaskCategory } from '@/entities/task-category';

export type TaskStatus = 'new' | 'in_progress' | 'completed';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  category: TaskCategory | null;
}
