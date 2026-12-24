import { TaskCard, useTasks } from '@/entities/task';

export function TaskList() {
  const { data: tasks, isLoading, isError } = useTasks();

  if (isLoading) {
    return <p className="text-muted-foreground">Загрузка задач...</p>;
  }

  if (isError) {
    return <p className="text-destructive">Не удалось загрузить задачи.</p>;
  }

  if (!tasks?.length) {
    return <p className="text-muted-foreground">Пока нет задач.</p>;
  }

  return (
    <div className="grid gap-3">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}
