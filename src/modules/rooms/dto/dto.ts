import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNumber, IsOptional, IsString } from "class-validator";

export class CreateRoomDto {
    @ApiProperty()
    @IsString()
    name: string;

    @ApiProperty()
    @IsNumber()
    branch_id: number;

    @ApiProperty()
    @IsNumber()
    capacity: number;
}



export class UpdateRoomDto {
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
    capacity?: number;
}
