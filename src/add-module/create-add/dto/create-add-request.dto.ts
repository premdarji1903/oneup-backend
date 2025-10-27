import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export class CreateAddRequestDto {
  @IsNotEmpty()
  @IsString()
  adName: string;

  @IsNotEmpty()
  @IsString()
  adDescription: string;

  @IsNotEmpty()
  @IsBoolean()
  isActive: boolean;
}
