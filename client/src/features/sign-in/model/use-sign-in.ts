import { useMutation } from '@tanstack/react-query';

import { signInUser } from '../api/sign-in';

export function useSignIn() {
  return useMutation({
    mutationFn: signInUser,
  });
}
