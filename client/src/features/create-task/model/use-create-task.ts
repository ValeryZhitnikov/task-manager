import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createTask } from '../api/create-task';
import { taskQueries } from '@/entities/task';

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTask,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: taskQueries.all(),
      });
    },
  });
}
