import { IsNotEmpty, IsString } from "class-validator";

export class VerifyTokenRequestDTO {
    @IsString()
    @IsNotEmpty()
    id: string
}
