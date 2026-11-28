import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

export class ApplicationsQueryDto {
    @ApiPropertyOptional({ type: String, maxLength: 100, description: 'Búsqueda de texto', example: 'maria' })
    @IsOptional()
    @IsString()
    @MaxLength(100)
    search?: string;

    @ApiPropertyOptional({ type: Number, minimum: 1, description: 'Filtrar por estudiante', example: 1 })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    studentId?: number;

    @ApiPropertyOptional({ type: Number, minimum: 1, description: 'Filtrar por beca', example: 1 })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    scholarshipId?: number;

    @ApiPropertyOptional({ type: Boolean, description: 'Solo estudiantes activos', example: true })
    @IsOptional()
    @Transform(({ value }) => {
        if (value === 'true') return true;
        if (value === 'false') return false;
        return value;
    })
    @IsBoolean()
    activeOnly?: boolean;

    @ApiPropertyOptional({ enum: ['pendiente', 'revision', 'aprobada', 'rechazada', 'correccion'], description: 'Filtrar por estado' })
    @IsOptional()
    @IsIn([
        'pendiente',
        'revision',
        'aprobada',
        'rechazada',
        'correccion',
    ])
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

    @ApiPropertyOptional({ enum: ['id', 'gpa', 'income', 'status'], default: 'id', description: 'Campo de ordenamiento' })
    @IsOptional()
    @IsIn(['id', 'gpa', 'income', 'status'])
    sortBy: string = 'id';

    @ApiPropertyOptional({ enum: ['ASC', 'DESC'], default: 'ASC', description: 'Dirección del orden' })
    @IsOptional()
    @Transform(({ value }) =>
        typeof value === 'string' ? value.toUpperCase() : value,
    )
    @IsIn(['ASC', 'DESC'])
    order: 'ASC' | 'DESC' = 'ASC';
}
