import type { UpdateTaskRequest } from '@/entities/task/model/task-request.types';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateTask } from '../api/update-task';
import { taskQueries } from '@/entities/task';

interface UpdateTaskVariables {
  id: number;
  data: UpdateTaskRequest;
}

export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: UpdateTaskVariables) => updateTask(id, data),

    onSuccess: (updatedTask) => {
      queryClient.setQueryData(taskQueries.detail(updatedTask.id), updatedTask);

      queryClient.invalidateQueries({
        queryKey: taskQueries.all(),
      });
    },
  });
}
