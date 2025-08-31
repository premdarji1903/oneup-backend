import { Transform } from 'class-transformer';
import { IsArray, IsDateString, IsNotEmpty, IsString } from 'class-validator';

export class CreateEventRequestDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  description: string;

  @IsArray()
  eventTypes: string[];

  @IsArray()
  games: string[];

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsDateString()
  startDate: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsDateString()
  endDate: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsDateString()
  registrationStartDate: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsDateString()
  registrationEndDate: string;
}
