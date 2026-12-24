import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';

import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Textarea } from '@/shared/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';

import {
  createTaskSchema,
  type CreateTaskFormValues,
} from '../model/create-task.schema';

import { useTaskCategories } from '@/entities/task-category';
import { useCreateTask } from '../model/use-create-task';
import { TASK_STATUS_OPTIONS } from '@/entities/task';

export function CreateTaskForm() {
  const navigate = useNavigate();

  const createTaskMutation = useCreateTask();

  const {
    data: categories,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
  } = useTaskCategories();

  const form = useForm<CreateTaskFormValues>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: '',
      description: '',
      category: undefined,
    },
  });

  async function onSubmit(values: CreateTaskFormValues) {
    try {
      const task = await createTaskMutation.mutateAsync({
        ...values,
        status: TASK_STATUS_OPTIONS[0].value, // Устанавливаем статус по умолчанию как "new"
      });

      navigate(`/tasks/${task.id}`);
    } catch {
      // Ошибка отображается через createTaskMutation.isError
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      {/* Название */}
      <div className="space-y-2">
        <label htmlFor="title" className="text-sm font-medium">
          Название
        </label>

        <Input
          id="title"
          placeholder="Введите название задачи"
          {...form.register('title')}
        />

        {form.formState.errors.title && (
          <p className="text-sm text-destructive">
            {form.formState.errors.title.message}
          </p>
        )}
      </div>

      {/* Описание */}
      <div className="space-y-2">
        <label htmlFor="description" className="text-sm font-medium">
          Описание
        </label>

        <Textarea
          id="description"
          placeholder="Введите описание задачи"
          {...form.register('description')}
        />

        {form.formState.errors.description && (
          <p className="text-sm text-destructive">
            {form.formState.errors.description.message}
          </p>
        )}
      </div>

      {/* Категория */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Категория</label>

        <Controller
          control={form.control}
          name="category"
          render={({ field }) => {
            const categoryOptions = [
              { value: '__none__', label: 'Без категории' },
              ...(categories ?? []).map((category) => ({
                value: String(category.id),
                label: category.name,
              })),
            ];

            return (
              <Select
                value={field.value?.toString() ?? '__none__'}
                onValueChange={(value) =>
                  field.onChange(
                    value === '__none__' || value === null
                      ? undefined
                      : Number(value),
                  )
                }
                items={categoryOptions}
                disabled={isCategoriesLoading || isCategoriesError}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Выберите категорию" />
                </SelectTrigger>

                <SelectContent>
                  {categoryOptions.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            );
          }}
        />

        {isCategoriesLoading && (
          <p className="text-sm text-muted-foreground">Загрузка категорий...</p>
        )}

        {isCategoriesError && (
          <p className="text-sm text-destructive">
            Не удалось загрузить категории.
          </p>
        )}
      </div>

      {/* Ошибка создания */}
      {createTaskMutation.isError && (
        <p className="text-sm text-destructive">
          Не удалось создать задачу. Попробуйте ещё раз.
        </p>
      )}

      {/* Кнопки */}
      <div className="flex justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate('/tasks')}
        >
          Отмена
        </Button>

        <Button type="submit" disabled={createTaskMutation.isPending}>
          {createTaskMutation.isPending ? 'Создание...' : 'Создать задачу'}
        </Button>
      </div>
    </form>
  );
}
