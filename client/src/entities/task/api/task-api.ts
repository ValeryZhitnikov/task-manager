import { apiClient } from '@/shared/api/client';

import type { Task } from '../model/task.types';

export async function getTasks(): Promise<Task[]> {
  const { data } = await apiClient.get<Task[]>('/v1/tasks');

  return data;
}

export async function getTask(id: number): Promise<Task> {
  const { data } = await apiClient.get<Task>(`/v1/tasks/${id}`);

  return data;
}
