import { useMutation, useQueryClient } from '@tanstack/react-query';

import { signOutUser } from '../api/sign-out';
import { userKeys } from '@/entities/user';

export function useSignOut() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: signOutUser,

    onSuccess: () => {
      queryClient.removeQueries({
        queryKey: userKeys.current,
      });
    },
  });
}
