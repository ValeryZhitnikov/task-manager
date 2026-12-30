import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { TaskCategory } from '../../task-categories/entities/task-category.entity.js';
import { User } from '../../users/entities/user.entity.js';

export enum TaskStatus {
  NEW = 'new',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
}

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({
    type: 'enum',
    enum: TaskStatus,
    default: TaskStatus.NEW,
  })
  status: TaskStatus;

  @ManyToOne(() => TaskCategory, (category) => category.tasks, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'category_id' })
  category: Relation<TaskCategory | null>;

  @ManyToOne(() => User, (user) => user.tasks, {
    nullable: true,
  })
  @JoinColumn({ name: 'user_id' })
  user: Relation<User | null>;
}
