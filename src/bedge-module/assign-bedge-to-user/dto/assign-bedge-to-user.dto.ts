import { IsArray, IsString } from 'class-validator';

export class AssignBedgeToUserRequestDto {
  @IsString()
  userId: string;

  @IsArray()
  bedges: string[];
}
