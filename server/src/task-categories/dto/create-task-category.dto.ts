import { IsString, MinLength } from 'class-validator';

export class CreateTaskCategoryDto {
  @IsString()
  @MinLength(1)
  name: string;
}
