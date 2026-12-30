import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  NotFoundException,
  ParseIntPipe,
} from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { Task } from './entities/task.entity.js';
import { Permissions } from '../common/rbac/decorators/permissions.decorator.js';
import { RolePermission } from '../common/rbac/enums/role-permission.enum.js';

@Controller('v1/tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @Permissions([RolePermission.TASK_CREATE])
  async create(@Body() taskDto: CreateTaskDto): Promise<Task> {
    return this.tasksService.create(taskDto);
  }

  @Get()
  @Permissions([RolePermission.TASK_READ])
  async findAll(): Promise<Task[]> {
    return this.tasksService.findAll();
  }

  @Get(':id')
  @Permissions([RolePermission.TASK_READ])
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Task> {
    const task = await this.tasksService.findOne(id);

    if (!task) {
      throw new NotFoundException('Задача не найдена');
    }

    return task;
  }

  @Patch(':id')
  @Permissions([RolePermission.TASK_UPDATE])
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskDto: UpdateTaskDto,
  ): Promise<Task> {
    return this.tasksService.update(id, updateTaskDto);
  }

  @Delete(':id')
  @Permissions([RolePermission.TASK_DELETE])
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.tasksService.remove(id);
  }
}
