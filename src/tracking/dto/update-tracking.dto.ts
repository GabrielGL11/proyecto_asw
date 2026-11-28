import { PartialType } from '@nestjs/swagger';
import { CreateTrackingDto } from './create-tracking.dto.js';

export class UpdateTrackingDto extends PartialType(CreateTrackingDto) {}
