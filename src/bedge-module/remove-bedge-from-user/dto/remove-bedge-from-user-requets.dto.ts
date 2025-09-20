import { IsNotEmpty, IsString } from 'class-validator';

export class RemoveBedgeFromUserRequestDto {
  @IsString()
  @IsNotEmpty()
  bedgeId: string;

  @IsString()
  @IsNotEmpty()
  userId: string;
}
