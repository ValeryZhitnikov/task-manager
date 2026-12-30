import { createBrowserRouter, Navigate } from 'react-router-dom';

import { RootLayout } from '@/app/layouts/root-layout';

import { TasksPage } from '@/pages/tasks';
import { TaskCreatePage } from '@/pages/task-create';
import { TaskDetailsPage } from '@/pages/task-details';
import { SignUpPage } from '@/pages/sign-up';
import { SignInPage } from '@/pages/sign-in';
import { NotFoundPage } from '@/pages/not-found';

import { ProtectedRoute } from './protected-route';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <Navigate to="/sign-in" replace />,
      },
      {
        path: '/sign-up',
        element: <SignUpPage />,
      },
      {
        path: '/sign-in',
        element: <SignInPage />,
      },
      {
        element: <ProtectedRoute />,
        children: [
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
        ],
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]);
