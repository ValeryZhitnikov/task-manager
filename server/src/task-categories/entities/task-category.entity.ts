import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Task } from '../../tasks/entities/task.entity.js';

@Entity('task_categories')
export class TaskCategory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    unique: true,
  })
  name: string;

  @OneToMany(() => Task, (task) => task.category)
  tasks: Relation<Task[]>;
}
