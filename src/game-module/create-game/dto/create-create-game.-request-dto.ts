import { IsNotEmpty, IsString, Length } from "class-validator";

export class CreateGameDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @Length(5, 100)
    description: string;

    @IsNotEmpty()
    @IsString()
    status: string;
}
