import { apiClient } from '@/shared/api/client';
import type { Task, UpdateTaskRequest } from '@/entities/task';

export async function updateTask(
  id: number,
  payload: UpdateTaskRequest,
): Promise<Task> {
  const { data } = await apiClient.patch<Task>(`/tasks/${id}`, payload);

  return data;
}
