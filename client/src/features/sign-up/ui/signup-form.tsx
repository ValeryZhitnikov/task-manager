import axios from 'axios';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, Link } from 'react-router-dom';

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
import { useSignUp } from '@/features/sign-up/model/use-sign-up';
import { signUpSchema, type SignUpFormValues } from '../model/sign-up.schema';

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
  const navigate = useNavigate();

  const signUpMutation = useSignUp();

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  async function onSubmit(values: SignUpFormValues) {
    const user = {
      username: values.username,
      email: values.email,
      password: values.password,
    };
    try {
      await signUpMutation.mutateAsync(user);

      navigate(`/sign-in`);
    } catch {
      // Ошибка отображается через signUpMutation.isError
    }
  }

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Создать аккаунт</CardTitle>
        <CardDescription>
          Заполните информацию для создания аккаунта
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="username">Имя пользователя</FieldLabel>
              <Input
                id="username"
                type="text"
                placeholder="JohnDoe"
                {...form.register('username')}
              />
              {form.formState.errors.username && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.username.message}
                </p>
              )}
            </Field>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                {...form.register('email')}
              />
              {form.formState.errors.email && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.email.message}
                </p>
              )}
              {/* <FieldDescription>
                Будет использован для подтверждения регистрации и связи с Вами
              </FieldDescription> */}
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Пароль</FieldLabel>
              <Input
                id="password"
                type="password"
                {...form.register('password')}
              />
              <FieldDescription>Минимум 8 символов</FieldDescription>
              {form.formState.errors.password && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.password.message}
                </p>
              )}
            </Field>
            <Field>
              <FieldLabel htmlFor="confirm-password">
                Подтверждение пароля
              </FieldLabel>
              <Input
                id="confirm-password"
                type="password"
                {...form.register('confirmPassword')}
              />
              <FieldDescription>Пожалуйста, повторите пароль</FieldDescription>
              {form.formState.errors.confirmPassword && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.confirmPassword.message}
                </p>
              )}
            </Field>
            {signUpMutation.isError && (
              <p className="text-sm text-destructive">
                {axios.isAxiosError(signUpMutation.error)
                  ? signUpMutation.error.response?.data?.message ||
                    'Не удалось создать пользователя. Попробуйте ещё раз.'
                  : 'Не удалось создать пользователя. Попробуйте ещё раз.'}
              </p>
            )}
            <FieldGroup>
              <Field>
                <Button type="submit" disabled={signUpMutation.isPending}>
                  {signUpMutation.isPending
                    ? 'Регистрация...'
                    : 'Зарегистрироваться'}
                </Button>
                <FieldDescription className="px-6 text-center">
                  Уже есть аккаунт? <Link to="/sign-in">Войти</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
