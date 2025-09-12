import { IsOptional, IsString } from 'class-validator';

export class UpdateBedgeRequestDto {
  @IsString()
  @IsOptional()
  bedgeName: string;
}
