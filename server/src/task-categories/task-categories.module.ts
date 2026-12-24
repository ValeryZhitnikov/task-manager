import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TaskCategoriesService } from './task-categories.service.js';
import { TaskCategoriesController } from './task-categories.controller.js';
import { TaskCategory } from './entities/task-category.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([TaskCategory])],
  controllers: [TaskCategoriesController],
  providers: [TaskCategoriesService],
})
export class TaskCategoriesModule {}
