import { PartialType } from '@nestjs/mapped-types';
import { CreateTaskCategoryDto } from './create-task-category.dto.js';

export class UpdateTaskCategoryDto extends PartialType(CreateTaskCategoryDto) {}
