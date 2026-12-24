import { Link } from 'react-router-dom';
import { buttonVariants } from '@/shared/ui/button';

export function NotFoundPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4">
      <h1 className="text-6xl font-bold">404</h1>

      <p className="text-muted-foreground">Страница не найдена</p>

      <Link
        to="/tasks"
        className={buttonVariants({ variant: 'secondary', size: 'sm' })}
      >
        Вернуться к задачам
      </Link>
    </div>
  );
}
