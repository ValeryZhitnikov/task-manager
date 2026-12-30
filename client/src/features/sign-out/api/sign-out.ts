import { apiClient } from '@/shared/api/client';

export async function signOutUser(): Promise<void> {
  await apiClient.post('auth/sign-out');
}
