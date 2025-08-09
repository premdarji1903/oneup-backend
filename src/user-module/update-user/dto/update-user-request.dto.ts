import { IsDateString, IsNotEmpty, IsOptional, IsString, Length } from "class-validator";
export class UpdateUserDTO {

    @IsNotEmpty()
    @IsString()
    userId: string;

    @IsOptional()
    @IsString()
    @Length(2, 50)
    name?: string;

    @IsOptional()
    @IsDateString()
    dob?: string;

    @IsOptional()
    @IsString()
    @Length(5, 100)
    address?: string;

    @IsOptional()
    @IsString()
    email?: string;
}