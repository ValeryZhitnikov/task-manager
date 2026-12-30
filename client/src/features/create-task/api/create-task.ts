import { apiClient } from '@/shared/api/client';

import type { Task, CreateTaskRequest } from '@/entities/task';

export async function createTask(payload: CreateTaskRequest): Promise<Task> {
  const { data } = await apiClient.post<Task>('/v1/tasks', payload);

  return data;
}
