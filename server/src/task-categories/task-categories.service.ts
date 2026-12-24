import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTaskCategoryDto } from './dto/create-task-category.dto.js';
import { UpdateTaskCategoryDto } from './dto/update-task-category.dto.js';
import { TaskCategory } from './entities/task-category.entity.js';

@Injectable()
export class TaskCategoriesService {
  constructor(
    @InjectRepository(TaskCategory)
    private readonly taskCategoryRepository: Repository<TaskCategory>,
  ) {}

  async create(
    createTaskCategoryDto: CreateTaskCategoryDto,
  ): Promise<TaskCategory> {
    const taskCategory = this.taskCategoryRepository.create(
      createTaskCategoryDto,
    );
    return this.taskCategoryRepository.save(taskCategory);
  }

  async findAll(): Promise<TaskCategory[]> {
    return this.taskCategoryRepository.find();
  }

  async findOne(id: number): Promise<TaskCategory | null> {
    return this.taskCategoryRepository.findOne({ where: { id } });
  }

  async update(
    id: number,
    updateTaskCategoryDto: UpdateTaskCategoryDto,
  ): Promise<TaskCategory> {
    const result = await this.taskCategoryRepository.update(
      id,
      updateTaskCategoryDto,
    );

    if (result.affected === 0) {
      throw new NotFoundException(`Категория с ID ${id} не найдена`);
    }

    return this.taskCategoryRepository.findOneByOrFail({ id });
  }

  async remove(id: number): Promise<void> {
    const result = await this.taskCategoryRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Категория с ID ${id} не найдена`);
    }
  }
}
