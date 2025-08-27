import { IsString, IsNotEmpty, IsEmail, IsNumber } from "class-validator";

export class CreateTeacherDto {
	@IsString()
	@IsNotEmpty()
	full_name: string;

	@IsEmail()
	@IsString()
	@IsNotEmpty()
	email: string;

	@IsNumber()
	@IsNotEmpty()
	university_id: number;
}
