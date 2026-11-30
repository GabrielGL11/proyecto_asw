import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsDateString, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';
export class CreateScholarshipDto {
    @ApiProperty({ type: String, example: 'Beca de excelencia académica' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ type: String, example: 'Para estudiantes con promedio superior a 9' })
    @IsString()
    @IsNotEmpty()
    description: string;

    @ApiProperty({ type: Number, minimum: 0, example: 1500 })
    @IsNumber()
    @Min(0)
    amount: number;

    @ApiProperty({ type: String, format: 'date', example: '2026-01-01' })
    @IsDateString()
    startDate: string;

    @ApiProperty({ type: String, format: 'date', example: '2026-12-31' })
    @IsDateString()
    endDate: string;

    @ApiProperty({ type: Boolean, example: true })
    @IsBoolean()
    isActive: boolean;
}
