import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { TaskCategoriesService } from './task-categories.service.js';
import { CreateTaskCategoryDto } from './dto/create-task-category.dto.js';
import { UpdateTaskCategoryDto } from './dto/update-task-category.dto.js';
import { TaskCategory } from './entities/task-category.entity.js';

@Controller('v1/task-categories')
export class TaskCategoriesController {
  constructor(private readonly taskCategoriesService: TaskCategoriesService) {}

  @Post()
  async create(
    @Body() createTaskCategoryDto: CreateTaskCategoryDto,
  ): Promise<TaskCategory> {
    return this.taskCategoriesService.create(createTaskCategoryDto);
  }

  @Get()
  async findAll(): Promise<TaskCategory[]> {
    return this.taskCategoriesService.findAll();
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<TaskCategory | null> {
    return this.taskCategoriesService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskCategoryDto: UpdateTaskCategoryDto,
  ): Promise<TaskCategory> {
    return this.taskCategoriesService.update(id, updateTaskCategoryDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.taskCategoriesService.remove(id);
  }
}
