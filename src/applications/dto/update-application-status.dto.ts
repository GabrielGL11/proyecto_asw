import { ApiProperty } from '@nestjs/swagger';
import { IsIn } from 'class-validator';

export const APPLICATION_STATUSES = [
    'pendiente',
    'revision',
    'aprobada',
    'rechazada',
    'correccion',
] as const;

export class UpdateApplicationStatusDto {
    @ApiProperty({ enum: APPLICATION_STATUSES, example: 'aprobada' })
    @IsIn(APPLICATION_STATUSES, {
        message: `status debe ser uno de: ${APPLICATION_STATUSES.join(', ')}`,
    })
    status: (typeof APPLICATION_STATUSES)[number];
}
