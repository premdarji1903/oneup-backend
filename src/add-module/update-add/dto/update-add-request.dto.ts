import { IsOptional, IsString } from 'class-validator';

export class UpdateAddRequestDto {
  @IsString()
  @IsOptional()
  id?: string;

  @IsString()
  @IsOptional()
  adName: string;

  @IsString()
  @IsOptional()
  adDescription: string;

  @IsString()
  @IsOptional()
  isActive: string;
}
