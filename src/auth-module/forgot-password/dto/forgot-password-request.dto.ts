import { IsEmail, IsString } from 'class-validator';

export class ForgotPasswordRequestDto {
  @IsString()
  @IsEmail()
  email: string;
}
