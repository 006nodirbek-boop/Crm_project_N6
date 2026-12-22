import { ApiPropertyOptional } from '@nestjs/swagger';
import {IsDecimal,IsNumber,IsOptional,IsString,} from 'class-validator';

export class UpdateCourseDto {
    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    name?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    branch_id?: number;

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    duration_hours?: number;

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    duration_month?: number;

    @ApiPropertyOptional()
    @IsOptional()
    @IsDecimal()
    price?: number;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    description?: string;
}
