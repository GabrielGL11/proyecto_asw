import { PartialType } from '@nestjs/swagger';
import { CreateScholarshipDto } from './create-scholarship.dto.js';

export class UpdateScholarshipDto extends PartialType(CreateScholarshipDto) {}
