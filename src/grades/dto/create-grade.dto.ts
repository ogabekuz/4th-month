import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateGradeDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  level: number;
}
