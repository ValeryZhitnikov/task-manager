import { useQuery } from '@tanstack/react-query';
import { getTask, getTasks } from './task-api';

export const taskQueries = {
  all: () => ['tasks'] as const,

  detail: (id: number) => ['tasks', id] as const,
};

export function useTasks() {
  return useQuery({
    queryKey: taskQueries.all(),
    queryFn: getTasks,
  });
}

export function useTask(id: number) {
  return useQuery({
    queryKey: taskQueries.detail(id),
    queryFn: () => getTask(id),
    enabled: Number.isInteger(id) && id > 0,
  });
}
