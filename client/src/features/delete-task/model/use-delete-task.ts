import { useMutation, useQueryClient } from '@tanstack/react-query';

import { deleteTask } from '../api/delete-task';
import { taskQueries } from '@/entities/task';

export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTask,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: taskQueries.all(),
      });
    },
  });
}
