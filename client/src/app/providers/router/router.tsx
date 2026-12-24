import { createBrowserRouter, Navigate } from 'react-router-dom';

import { TasksPage } from '@/pages/tasks';
import { TaskCreatePage } from '@/pages/task-create';
import { TaskDetailsPage } from '@/pages/task-details';
import { NotFoundPage } from '@/pages/not-found';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/tasks" replace />,
  },
  {
    path: '/tasks',
    element: <TasksPage />,
  },
  {
    path: '/tasks/new',
    element: <TaskCreatePage />,
  },
  {
    path: '/tasks/:id',
    element: <TaskDetailsPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
