import { TaskList } from '@/widgets/task-list';
import { buttonVariants } from '@/shared/ui/button';
import { Link } from 'react-router-dom';

export function TasksPage() {
  return (
    <div className="container mx-auto max-w-4xl space-y-6 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Все задачи</h1>

          <p className="text-muted-foreground">Управление задачами</p>
        </div>
        <Link
          to="/tasks/new"
          className={buttonVariants({
            variant: 'default',
            size: 'default',
          })}
        >
          Создать задачу
        </Link>
      </div>

      <TaskList />
    </div>
  );
}
