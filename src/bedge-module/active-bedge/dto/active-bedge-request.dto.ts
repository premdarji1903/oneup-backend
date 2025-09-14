import { IsBoolean, IsString } from 'class-validator';

export class ActiveBedgeDto {
  @IsString()
  bedgeId: string;

  @IsBoolean()
  isActive: boolean;
}
