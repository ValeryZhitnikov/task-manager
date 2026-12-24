import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import { useTask, TASK_STATUS_OPTIONS } from '@/entities/task';

import { useDeleteTask } from '@/features/delete-task';
import { EditTaskForm } from '@/features/edit-task';

import { Button, buttonVariants } from '@/shared/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/ui/card';
import { Badge } from '@/shared/ui/badge';

export function TaskDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const taskId = Number(id);

  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const deleteTaskMutation = useDeleteTask();

  const { data: task, isLoading, isError } = useTask(taskId);

  async function handleDelete() {
    try {
      await deleteTaskMutation.mutateAsync(taskId);
      navigate('/tasks');
    } catch {
      // Ошибка будет обработана через deleteTaskMutation.isError
    }
  }

  if (!Number.isInteger(taskId) || taskId <= 0) {
    return <p>Некорректный идентификатор задачи.</p>;
  }

  if (isLoading) {
    return <p>Загрузка задачи...</p>;
  }

  if (isError) {
    return <p>Не удалось загрузить задачу.</p>;
  }

  if (!task) {
    return <p>Задача не найдена.</p>;
  }

  const statusOption = TASK_STATUS_OPTIONS.find(
    (option) => option.value === task.status,
  );

  return (
    <div className="container mx-auto max-w-4xl space-y-6 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">
          {isEditing ? 'Редактирование задачи' : 'Детали задачи'}
        </h1>

        <Link
          to="/tasks"
          className={buttonVariants({
            variant: 'default',
            size: 'default',
          })}
        >
          Назад к списку
        </Link>
      </div>

      {isEditing ? (
        <EditTaskForm
          task={task}
          onCancel={() => setIsEditing(false)}
          onSuccess={() => setIsEditing(false)}
        />
      ) : (
        <>
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <CardTitle>{task.title}</CardTitle>

                  <CardDescription>
                    {task.description || 'Описание отсутствует'}
                  </CardDescription>
                </div>

                <Badge variant={statusOption?.variant ?? 'secondary'}>
                  {statusOption?.label ?? task.status}
                </Badge>
              </div>
            </CardHeader>

            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Категория</p>

                <p className="font-medium">
                  {task.category?.name ?? 'Не указана'}
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-2">
            <Button
              onClick={() => setIsEditing(true)}
              className="cursor-pointer"
            >
              Редактировать
            </Button>

            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteTaskMutation.isPending}
              className="cursor-pointer"
            >
              {deleteTaskMutation.isPending ? 'Удаление...' : 'Удалить задачу'}
            </Button>
          </div>

          {deleteTaskMutation.isError && (
            <p className="text-sm text-destructive">
              Не удалось удалить задачу. Попробуйте ещё раз.
            </p>
          )}
        </>
      )}
    </div>
  );
}
