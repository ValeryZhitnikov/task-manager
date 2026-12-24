import { Link } from 'react-router-dom';
import type { Task } from '../model/task.types';
import { buttonVariants } from '@/shared/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared/ui/card';
import { TASK_STATUS_OPTIONS } from '@/entities/task';
import { Badge } from '@/shared/ui/badge';

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const statusOption = TASK_STATUS_OPTIONS.find(
    (option) => option.value === task.status,
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>{task.title}</CardTitle>
      </CardHeader>
      <CardContent className="-mb-(--card-spacing)">
        <p className="text-sm text-muted-foreground">{task.description}</p>
        <p className="text-sm text-muted-foreground">
          Категория: {task.category?.name ?? 'Без категории'}
        </p>
        <Badge variant={statusOption?.variant ?? 'secondary'}>
          {statusOption?.label ?? task.status}
        </Badge>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Link
          to={`/tasks/${task.id}`}
          className={buttonVariants({ variant: 'secondary', size: 'sm' })}
        >
          Подробнее
        </Link>
      </CardFooter>
    </Card>
  );
}
