import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateApplicationDto } from './create-application.dto.js';

/** No permite cambiar studentId ni scholarshipId (se rechazan con 400). */
export class UpdateApplicationDto extends PartialType(
  OmitType(CreateApplicationDto, ['studentId', 'scholarshipId'] as const),
) {}
