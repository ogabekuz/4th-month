import { IsNotEmpty, IsOptional, IsString, IsEmail } from "class-validator";

export class CreateParentDto {
	@IsString()
	@IsNotEmpty()
	full_name: string;

	@IsEmail()
	@IsString()
	@IsOptional()
	email: string;
}
