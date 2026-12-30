import { useQuery } from '@tanstack/react-query';
import { getCurrentUser } from './get-current-user';

export const userKeys = {
  all: ['users'] as const,
  current: ['users', 'current'] as const,
};

export function useCurrentUser() {
  return useQuery({
    queryKey: userKeys.current,
    queryFn: getCurrentUser,
    retry: false,
  });
}
