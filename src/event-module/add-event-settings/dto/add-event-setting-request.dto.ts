import { IsBoolean, IsOptional } from 'class-validator';

export class AddEventSettingsRequestDto {
  @IsOptional()
  @IsBoolean()
  isShowName: boolean;

  @IsOptional()
  @IsBoolean()
  isShowDescription: boolean;

  @IsOptional()
  @IsBoolean()
  isShowStartDate: boolean;

  @IsOptional()
  @IsBoolean()
  isShowEndDate: boolean;

  @IsOptional()
  @IsBoolean()
  isShowRegistrationStartDate: boolean;

  @IsOptional()
  @IsBoolean()
  isShowRegistrationEndDate: boolean;
}
