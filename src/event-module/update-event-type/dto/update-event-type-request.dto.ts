import { IsOptional, IsString } from "class-validator";

export class UpdateEventTypeRequestDto {
    @IsString()
    @IsOptional()
    eventTypeName: string
}
