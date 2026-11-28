import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

export class DocumentsQueryDto {
    @ApiPropertyOptional({ type: String, maxLength: 100, description: 'Búsqueda de texto', example: 'maria' })
    @IsOptional()
    @IsString()
    @MaxLength(100)
    search?: string;

    @ApiPropertyOptional({ type: Number, minimum: 1, description: 'Filtrar por solicitud', example: 1 })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    applicationId?: number;

    @ApiPropertyOptional({ enum: ['pendiente', 'cargado', 'observado', 'aprobado'], description: 'Filtrar por estado' })
    @IsOptional()
    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim().toLowerCase() : value,
    )
    @IsIn(['pendiente', 'cargado', 'observado', 'aprobado'])
    status?: string;

    @ApiPropertyOptional({ type: Number, minimum: 1, default: 1, example: 1, description: 'Número de página' })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    page: number = 1;

    @ApiPropertyOptional({ type: Number, minimum: 1, maximum: 50, default: 10, example: 10, description: 'Elementos por página (máximo 50)' })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(50)
    limit: number = 10;

    @ApiPropertyOptional({ enum: ['id', 'name', 'status', 'applicationId'], default: 'id', description: 'Campo de ordenamiento' })
    @IsOptional()
    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim().toLowerCase() : value,
    )
    @IsIn(['id', 'name', 'status', 'applicationId'])
    sortBy: string = 'id';

    @ApiPropertyOptional({ enum: ['ASC', 'DESC'], default: 'ASC', description: 'Dirección del orden' })
    @IsOptional()
    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim().toUpperCase() : value,
    )
    @IsIn(['ASC', 'DESC'])
    order: 'ASC' | 'DESC' = 'ASC';
}
