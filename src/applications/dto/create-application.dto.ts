import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateApplicationDto {
  @ApiProperty({ type: Number, minimum: 1, example: 1 })
  @IsInt()
  @Min(1)
  studentId: number;

  @ApiProperty({ type: Number, minimum: 1, example: 1 })
  @IsInt()
  @Min(1)
  scholarshipId: number;

  @ApiProperty({ type: Number, minimum: 0, example: 9.2 })
  @IsNumber()
  @Min(0)
  gpa: number;

  @ApiProperty({ type: Number, minimum: 0, example: 650 })
  @IsNumber()
  @Min(0)
  income: number;

  @ApiPropertyOptional({ type: String, example: 'Adjunto certificado de notas' })
  @IsOptional()
  @IsString()
  comment?: string;
}
