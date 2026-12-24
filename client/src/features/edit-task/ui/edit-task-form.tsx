import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import type { Task } from '@/entities/task';
import { TASK_STATUS_OPTIONS } from '@/entities/task';
import { useTaskCategories } from '@/entities/task-category';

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
  editTaskSchema,
  type EditTaskFormValues,
} from '../model/edit-task.schema';

import { useUpdateTask } from '../model/use-update-task';

interface EditTaskFormProps {
  task: Task;
  onCancel: () => void;
  onSuccess: () => void;
}

export function EditTaskForm({ task, onCancel, onSuccess }: EditTaskFormProps) {
  const updateTaskMutation = useUpdateTask();

  const {
    data: categories,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
  } = useTaskCategories();

  const form = useForm<EditTaskFormValues>({
    resolver: zodResolver(editTaskSchema),
    defaultValues: {
      title: task.title,
      description: task.description,
      status: task.status,
      category: task.category?.id ?? null,
    },
  });

  async function onSubmit(values: EditTaskFormValues) {
    try {
      await updateTaskMutation.mutateAsync({
        id: task.id,
        data: values,
      });

      onSuccess();
    } catch {
      // Ошибка будет обработана через updateTaskMutation.isError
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

      {/* Статус */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Статус</label>

        <Controller
          control={form.control}
          name="status"
          render={({ field }) => (
            <Select
              value={field.value}
              onValueChange={field.onChange}
              items={TASK_STATUS_OPTIONS}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Выберите статус" />
              </SelectTrigger>

              <SelectContent>
                {TASK_STATUS_OPTIONS.map((status) => (
                  <SelectItem key={status.value} value={status.value}>
                    {status.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />

        {form.formState.errors.status && (
          <p className="text-sm text-destructive">
            {form.formState.errors.status.message}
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

      {/* Ошибка обновления */}
      {updateTaskMutation.isError && (
        <p className="text-sm text-destructive">
          Не удалось обновить задачу. Попробуйте ещё раз.
        </p>
      )}

      {/* Кнопки */}
      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          Отмена
        </Button>

        <Button type="submit" disabled={updateTaskMutation.isPending}>
          {updateTaskMutation.isPending ? 'Сохранение...' : 'Сохранить'}
        </Button>
      </div>
    </form>
  );
}
