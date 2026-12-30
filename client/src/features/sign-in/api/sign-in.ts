import { apiClient } from '@/shared/api/client';

import type { SignInRequest, SignInResponse } from '@/entities/user';

export async function signInUser(
  payload: SignInRequest,
): Promise<SignInResponse> {
  const { data } = await apiClient.post<SignInResponse>(
    '/auth/sign-in',
    payload,
  );

  return data;
}
