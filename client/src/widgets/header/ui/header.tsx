import { useNavigate } from 'react-router-dom';

import { useCurrentUser } from '@/entities/user';
import { useSignOut } from '@/features/sign-out/model/use-sign-out';
import { Button } from '@/shared/ui/button';

export function Header() {
  const navigate = useNavigate();

  const { data: currentUser, isPending } = useCurrentUser();
  const signOutMutation = useSignOut();

  async function handleSignOut() {
    try {
      await signOutMutation.mutateAsync();
      navigate('/sign-in', { replace: true });
    } catch {
      // Не удалось выполнить выход.
    }
  }

  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <span className="text-lg font-semibold">Task Manager</span>

        {!isPending && currentUser && (
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              {currentUser.username}
            </span>

            <Button
              variant="outline"
              onClick={handleSignOut}
              disabled={signOutMutation.isPending}
              className="cursor-pointer"
            >
              {signOutMutation.isPending ? 'Выход...' : 'Выйти'}
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
