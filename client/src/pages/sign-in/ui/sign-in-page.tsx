import { SignInForm } from '@/features/sign-in/ui/sign-in-form';

export function SignInPage() {
  return (
    <div className="container mx-auto max-w-4xl space-y-6 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Войти</h1>
        </div>
      </div>

      <SignInForm />
    </div>
  );
}
