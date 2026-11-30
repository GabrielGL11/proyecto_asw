import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import type { Application } from '../../applications/entities/application.entity.js';

@Entity('tracking')
    export class Tracking {
    @ApiProperty({ type: Number, example: 1 })
    @PrimaryGeneratedColumn()
    id: number;

    @ApiProperty({ type: Number, example: 1 })
    @Column()
    applicationId: number;

    @ApiProperty({ type: String, example: 'revision' })
    @Column()
    status: string;

    @ApiPropertyOptional({ type: String, nullable: true, example: 'Documentos recibidos' })
    @Column({ nullable: true })
    comment: string;

    @ApiProperty({ type: String, example: '2026-11-18T15:00:00.000Z' })
    @Column()
    createdAt: string;

    @ManyToOne(
        'Application',
        'trackings',
        {
        nullable: false,
        onDelete: 'CASCADE',
        },
    )
    @JoinColumn({ name: 'applicationId' })
    application: Relation<Application>;
}