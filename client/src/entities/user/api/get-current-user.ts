import { apiClient } from '@/shared/api/client';
import type { CurrentUser } from '../model/user.types';

export async function getCurrentUser(): Promise<CurrentUser> {
  const { data } = await apiClient.get<CurrentUser>('/auth/me');

  return data;
}
