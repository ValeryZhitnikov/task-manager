import { apiClient } from '@/shared/api/client';

import type { TaskCategory } from '../model/task-category.types';

export async function getTaskCategories(): Promise<TaskCategory[]> {
  const { data } = await apiClient.get<TaskCategory[]>('/task-categories');

  return data;
}
