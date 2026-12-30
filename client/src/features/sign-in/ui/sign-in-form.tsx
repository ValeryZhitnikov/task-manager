import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import axios from 'axios';

import { Button } from '@/shared/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/ui/card';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from '@/shared/ui/field';
import { Input } from '@/shared/ui/input';

import { useSignIn } from '@/features/sign-in/model/use-sign-in';
import { signInSchema, type SignInFormValues } from '../model/sign-in.schema';

export function SignInForm({ ...props }: React.ComponentProps<typeof Card>) {
  const navigate = useNavigate();
  const location = useLocation();
  const signInMutation = useSignIn();

  const from = location.state?.from;

  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      identifier: '',
      password: '',
    },
  });

  async function onSubmit(values: SignInFormValues) {
    try {
      await signInMutation.mutateAsync(values);

      const redirectTo = from
        ? `${from.pathname}${from.search ?? ''}${from.hash ?? ''}`
        : '/tasks';

      navigate(redirectTo, { replace: true });
    } catch {
      // Ошибка отображается через signInMutation.isError
    }
  }

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Войдите в свой аккаунт</CardTitle>
        <CardDescription>
          Введите имя пользователя или Email и пароль
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="identifier">
                Имя пользователя или Email
              </FieldLabel>

              <Input
                id="identifier"
                type="text"
                autoComplete="username"
                {...form.register('identifier')}
              />

              {form.formState.errors.identifier && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.identifier.message}
                </p>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="password">Пароль</FieldLabel>

              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                {...form.register('password')}
              />

              {form.formState.errors.password && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.password.message}
                </p>
              )}
            </Field>

            {signInMutation.isError && (
              <p className="text-sm text-destructive">
                {axios.isAxiosError(signInMutation.error)
                  ? signInMutation.error.response?.data?.message ||
                    'Не удалось войти. Проверьте введённые данные.'
                  : 'Не удалось войти. Попробуйте ещё раз.'}
              </p>
            )}

            <Field>
              <Button type="submit" disabled={signInMutation.isPending}>
                {signInMutation.isPending ? 'Вход...' : 'Войти'}
              </Button>

              <FieldDescription className="text-center">
                Ещё нет аккаунта? <Link to="/sign-up">Зарегистрироваться</Link>
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
