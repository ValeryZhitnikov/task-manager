import { Navigate, Outlet, useLocation } from 'react-router-dom';
import axios from 'axios';

import { useCurrentUser } from '@/entities/user';

export function ProtectedRoute() {
  const location = useLocation();

  const { isPending, isError, error } = useCurrentUser();

  if (isPending) {
    return <p>Проверка авторизации...</p>;
  }

  if (isError && axios.isAxiosError(error) && error.response?.status === 401) {
    return <Navigate to="/sign-in" state={{ from: location }} replace />;
  }

  if (isError) {
    return <p>Не удалось проверить авторизацию. Попробуйте позже.</p>;
  }

  return <Outlet />;
}
