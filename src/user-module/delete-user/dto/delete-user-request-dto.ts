import { IsNotEmpty, IsString } from "class-validator";

export class DeleteUserRequestDTO {
    @IsString()
    @IsNotEmpty()
    id: string;
}