import { apiClient } from '@/shared/api/client';

import type { Task } from '@/entities/task';
import type { CreateTaskRequest } from '@/entities/task';

export async function createTask(payload: CreateTaskRequest): Promise<Task> {
  const { data } = await apiClient.post<Task>('/tasks', payload);

  return data;
}
