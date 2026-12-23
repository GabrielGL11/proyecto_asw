import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min, ValidateIf } from 'class-validator';

export class LinkStudentUserDto {
  @ApiProperty({ type: Number, nullable: true, example: 3, description: 'null quita el vínculo' })
  @ValidateIf((_, value) => value !== null)
  @IsInt()
  @Min(1)
  userId: number | null;
}
