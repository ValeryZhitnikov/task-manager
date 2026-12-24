import { useQuery } from '@tanstack/react-query';

import { getTaskCategories } from './task-category-api';

export const taskCategoryQueries = {
  all: () => ['task-categories'] as const,
};

export function useTaskCategories() {
  return useQuery({
    queryKey: taskCategoryQueries.all(),
    queryFn: getTaskCategories,
  });
}
