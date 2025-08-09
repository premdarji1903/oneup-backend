import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class OtpVerifyRequestDTO {
    @IsString()
    @IsNotEmpty()
    id: string;

    @IsNumber()
    @IsNotEmpty()
    otp: number
}
