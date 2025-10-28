import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class LoginRequestDTO {
  @IsNotEmpty()
  @IsString()
  playerId: string;

  @IsNotEmpty()
  @IsString()
  password: string;

  @IsString()
  @IsOptional()
  token?: string;
}
