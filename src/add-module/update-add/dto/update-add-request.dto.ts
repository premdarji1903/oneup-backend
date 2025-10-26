import { IsOptional, IsString } from 'class-validator';

export class UpdateAddRequestDto {
  @IsString()
  @IsOptional()
  id?: string;

  @IsString()
  @IsOptional()
  addName: string;

  @IsString()
  @IsOptional()
  addDescription: string;
}
