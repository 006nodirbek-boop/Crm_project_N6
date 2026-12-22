import { ApiPropertyOptional } from '@nestjs/swagger';
import {IsOptional,IsString,MinLength,} from 'class-validator';

export class UpdateCenterDto {
    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    @MinLength(3)
    name?: string;
}
