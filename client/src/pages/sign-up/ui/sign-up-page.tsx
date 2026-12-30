import { SignupForm } from '@/features/sign-up/ui/signup-form';

export function SignUpPage() {
  return (
    <div className="container mx-auto max-w-4xl space-y-6 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Регистрация</h1>
        </div>
      </div>

      <SignupForm />
    </div>
  );
}
