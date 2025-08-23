import { Transform } from "class-transformer";
import { IsArray, IsDateString, IsOptional, IsString } from "class-validator";

export class UpdateEventRequestDto {
    @IsOptional()
    @IsString()
    name: string

    @IsOptional()
    @IsString()
    description: string

    @IsOptional()
    @IsArray()
    eventTypes: string[]

    @IsOptional()
    @IsArray()
    games: string[]

    @IsOptional()
    @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    @IsDateString()
    startDate: string;

    @IsOptional()
    @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    @IsDateString()
    endDate: string;
}
