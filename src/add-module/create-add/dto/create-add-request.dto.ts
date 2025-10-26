import { IsNotEmpty, IsString } from 'class-validator';

export class CreateAddRequestDto {
  @IsNotEmpty()
  @IsString()
  addName: string;

  @IsNotEmpty()
  @IsString()
  addDescription: string;
}
