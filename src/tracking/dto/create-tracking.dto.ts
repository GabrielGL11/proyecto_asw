import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CreateTrackingDto {
    @ApiProperty({ type: Number, minimum: 1, example: 1 })
    @IsInt()
    @Min(1)
    applicationId: number;

    @ApiProperty({
        enum: ['pendiente', 'revision', 'aprobada', 'rechazada', 'correccion'],
        example: 'revision',
    })
    @IsIn(['pendiente', 'revision', 'aprobada', 'rechazada', 'correccion'])
    status: string;

    @ApiPropertyOptional({ type: String, example: 'Documentos recibidos, en revisión' })
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    comment?: string;
}
