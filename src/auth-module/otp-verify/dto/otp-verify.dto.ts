import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class OtpVerifyRequestDTO {
  @IsString()
  @IsNotEmpty()
  id: string;

  @IsNumber()
  @IsNotEmpty()
  otp: number;

  @IsOptional()
  @IsBoolean()
  isFromForgotPassword?: boolean;
}
