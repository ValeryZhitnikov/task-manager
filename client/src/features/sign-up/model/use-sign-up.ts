import { useMutation } from '@tanstack/react-query';

import { signUpUser } from '../api/sign-up';

export function useSignUp() {
  return useMutation({
    mutationFn: signUpUser,
  });
}
