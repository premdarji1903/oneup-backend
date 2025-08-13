import { Transform } from "class-transformer";
import { IsDateString, IsString, Length } from "class-validator";
export class CreateUserDto {
    @IsString()
    @Length(2, 50)
    name: string;

    @IsString()
    @Length(3, 20)
    username: string;

    @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    @IsDateString()
    dob: string;

    @IsString()
    @Length(5, 100)
    address: string;

    @IsString()
    email: string;

    @IsString()
    password: string;

    @IsString()
    confirmPassword: string;
}