import { IsNotEmpty, IsString } from "class-validator";

export class LogOutRequestDTO {
    @IsNotEmpty()
    @IsString()
    id: string
}
