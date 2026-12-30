import { apiClient } from '@/shared/api/client';

export async function deleteTask(id: number): Promise<void> {
  await apiClient.delete(`/v1/tasks/${id}`);
}
