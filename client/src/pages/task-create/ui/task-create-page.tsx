import { Link } from 'react-router-dom';

import { CreateTaskForm } from '@/features/create-task';
import { buttonVariants } from '@/shared/ui/button';

export function TaskCreatePage() {
  return (
    <div className="container mx-auto max-w-2xl space-y-6 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Создание задачи</h1>

        <Link to="/tasks" className={buttonVariants({ variant: 'outline' })}>
          Назад к списку
        </Link>
      </div>

      <CreateTaskForm />
    </div>
  );
}
