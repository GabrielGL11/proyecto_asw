import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import type { Application } from '../../applications/entities/application.entity.js';

export type DocumentStatus =
  | 'pendiente'
  | 'cargado'
  | 'observado'
  | 'aprobado';

@Entity('documents')
  export class Document {
    @ApiProperty({ type: Number, example: 1 })
    @PrimaryGeneratedColumn()
    id: number;

    @ApiProperty({ type: Number, example: 1 })
    @Column()
    applicationId: number;

    @ApiProperty({ type: String, example: 'Certificado de notas' })
    @Column()
    name: string;

    @ApiPropertyOptional({ type: String, nullable: true, example: 'https://ejemplo.com/certificado.pdf' })
    @Column({ nullable: true })
    url?: string;

    @ApiProperty({ enum: ['pendiente', 'cargado', 'observado', 'aprobado'], example: 'pendiente' })
    @Column({
      type: 'enum',
      enum: ['pendiente', 'cargado', 'observado', 'aprobado'],
      default: 'pendiente',
    })
    status: DocumentStatus;

    @Column({ type: 'bytea', nullable: true, select: false })
    file?: Buffer;

    @Column({ type: 'varchar', nullable: true })
    fileType?: string;

    @ManyToOne(
      'Application',
      'documents',
      {
        nullable: false,
        onDelete: 'CASCADE',
      },
    )
    @JoinColumn({ name: 'applicationId' })
    application: Relation<Application>;
}