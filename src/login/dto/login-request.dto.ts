import { IsNotEmpty, IsString } from "class-validator";

export class LoginRequestDTO {
    @IsNotEmpty()
    @IsString()
    playerId: string;

    @IsNotEmpty()
    @IsString()
    password: string
}
