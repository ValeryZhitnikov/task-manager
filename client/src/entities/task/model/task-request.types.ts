import type { TaskStatus } from './task.types';

export interface CreateTaskRequest {
  title: string;
  description: string;
  status: TaskStatus;
  category?: number;
}

export type UpdateTaskRequest = Omit<Partial<CreateTaskRequest>, 'category'> & {
  category?: number | null;
};
