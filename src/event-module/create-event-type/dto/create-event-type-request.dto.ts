import { IsNotEmpty, IsString } from "class-validator";

export class CreateEventTypeRequestDto {
    @IsNotEmpty()
    @IsString()
    eventTypeName: string
}
