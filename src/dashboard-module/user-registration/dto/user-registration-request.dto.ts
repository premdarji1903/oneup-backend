import { IsNotEmpty, IsString } from "class-validator";

export class UserRegistrationDto {

    @IsString()
    @IsNotEmpty()
    eventId: string
}
