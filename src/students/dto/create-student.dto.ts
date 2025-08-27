import { IsEmail, IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export class CreateStudentDto {
	@IsString()
	@IsNotEmpty()
	full_name: string;

	@Min(15)
	@IsNumber()
	@IsNotEmpty()
	age: number;

	@IsEmail()
	@IsNotEmpty()
	email: string;

	@Min(1)
	@IsNumber()
	@IsNotEmpty()
	university_id: number;

	@Min(1)
	@IsNumber()
	@IsNotEmpty()
	teacher_id: number;

	@Min(1)
	@IsNumber()
	@IsNotEmpty()
	parent_id: number;
}
