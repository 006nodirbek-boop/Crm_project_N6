
import { ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsOptional,
    IsPhoneNumber,
    IsString,
    MinLength,
} from 'class-validator';

export class UpdateBranchDto {
    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    @MinLength(3)
    name?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsPhoneNumber('UZ')
    phone?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    addres?: string;
}
