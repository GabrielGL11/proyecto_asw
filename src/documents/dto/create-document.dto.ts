import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CreateDocumentDto {
  @ApiProperty({ type: Number, minimum: 1, example: 1 })
  @IsInt()
  @Min(1)
  @Type(() => Number)
  applicationId: number;

  @ApiProperty({ type: String, example: 'Certificado de notas' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ type: String, example: 'https://ejemplo.com/certificado.pdf' })
  @IsOptional()
  @IsString()
  url?: string;
}
