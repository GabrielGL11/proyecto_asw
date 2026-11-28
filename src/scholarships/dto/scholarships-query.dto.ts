import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

export class ScholarshipsQueryDto {
    @ApiPropertyOptional({ type: Boolean, description: 'Filtrar por becas activas', example: true })
    @IsOptional()
    @Transform(({ value }) => {
        if (value === 'true') return true;
        if (value === 'false') return false;
        return value;
    })
    @IsBoolean()
    isActive?: boolean;

    @ApiPropertyOptional({ type: String, maxLength: 100, description: 'Búsqueda de texto', example: 'maria' })
    @IsOptional()
    @IsString()
    @MaxLength(100)
    search?: string;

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

    @ApiPropertyOptional({ enum: ['id', 'name', 'amount', 'startDate', 'endDate'], default: 'id', description: 'Campo de ordenamiento' })
    @IsOptional()
    @IsIn(['id', 'name', 'amount', 'startDate', 'endDate'])
    sortBy: string = 'id';

    @ApiPropertyOptional({ enum: ['ASC', 'DESC'], default: 'ASC', description: 'Dirección del orden' })
    @IsOptional()
    @Transform(({ value }) =>
        typeof value === 'string' ? value.toUpperCase() : value,
    )
    @IsIn(['ASC', 'DESC'])
    order: 'ASC' | 'DESC' = 'ASC';
}
