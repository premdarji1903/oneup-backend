import { IsNotEmpty, IsString } from 'class-validator';

export class CreateBedgeRequestDto {
  @IsNotEmpty()
  @IsString()
  bedgeName: string;
}
