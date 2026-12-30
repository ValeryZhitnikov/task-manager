import { apiClient } from '@/shared/api/client';

import type { SignUpUserRequest, User } from '@/entities/user';

export async function signUpUser(payload: SignUpUserRequest): Promise<User> {
  const { data } = await apiClient.post<User>('/auth/sign-up', payload);

  return data;
}
