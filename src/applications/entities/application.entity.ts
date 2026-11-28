import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique} from 'typeorm';
import type { Relation } from 'typeorm';
import type { Student } from '../../students/entities/students.entity.js';
import type { Scholarship } from '../../scholarships/entities/scholarship.entity.js';
import type { Document } from '../../documents/entities/document.entity.js';
import type { Tracking } from '../../tracking/entities/tracking.entity.js';
import type { User } from '../../users/entities/user.entity.js';

export type ApplicationStatus =
  | 'pendiente'
  | 'revision'
  | 'aprobada'
  | 'rechazada'
  | 'correccion';

@Entity('applications')
@Unique(['student', 'scholarship'])
  export class Application {
    @ApiProperty({ type: Number, example: 1 })
    @PrimaryGeneratedColumn()
    id: number;

    @ApiProperty({ type: Number, example: 1 })
    @Column()
    studentId: number;

    @ApiProperty({ type: Number, example: 1 })
    @Column()
    scholarshipId: number;

    @ApiProperty({ type: Number, example: 9.2 })
    @Column('decimal', { precision: 10, scale: 2 })
    gpa: number;

    @ApiProperty({ type: Number, example: 650 })
    @Column('decimal', { precision: 10, scale: 2 })
    income: number;

    @ApiPropertyOptional({ type: String, nullable: true, example: 'Adjunto certificado' })
    @Column({ nullable: true })
    comment?: string;

    // Propietario: usuario autenticado que creó la solicitud (nunca viene del cuerpo).
    @ApiPropertyOptional({ type: Number, nullable: true, example: 3 })
    @Column({ type: 'int', nullable: true })
    createdByUserId: number | null;

    @ApiProperty({ enum: ['pendiente', 'revision', 'aprobada', 'rechazada', 'correccion'], example: 'pendiente' })
    @Column({
      type: 'enum',
      enum: [
        'pendiente',
        'revision',
        'aprobada',
        'rechazada',
        'correccion',
      ],
      default: 'pendiente',
    })
    status: ApplicationStatus;

    @ManyToOne(
      'Student',
      'applications',
      {
        nullable: false,
        onDelete: 'RESTRICT',
      },
    )
    @JoinColumn({ name: 'studentId' })
    student: Relation<Student>;

    @ManyToOne(
      'Scholarship',
      'applications',
      {
        nullable: false,
        onDelete: 'RESTRICT',
      },
    )
    @JoinColumn({ name: 'scholarshipId' })
    scholarship: Relation<Scholarship>;

    @ManyToOne('User', {
      nullable: true,
      onDelete: 'SET NULL',
    })
    @JoinColumn({ name: 'createdByUserId' })
    createdBy: Relation<User> | null;

    @OneToMany(
      'Document',
      'application',
    )
    documents: Relation<Document[]>;

    @OneToMany(
      'Tracking',
      'application',
    )
    trackings: Relation<Tracking[]>;
}