import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, OneToMany,PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import type { Application } from '../../applications/entities/application.entity.js';

@Entity('scholarships')
    export class Scholarship {
    @ApiProperty({ type: Number, example: 1 })
    @PrimaryGeneratedColumn()
    id: number;

    @ApiProperty({ type: String, example: 'Beca de excelencia académica' })
    @Column()
    name: string;

    @ApiProperty({ type: String, example: 'Para promedio superior a 9' })
    @Column()
    description: string;

    @ApiProperty({ type: Number, example: 1500 })
    @Column()
    amount: number;

    @ApiProperty({ type: String, example: '2026-01-01' })
    @Column()
    startDate: string;

    @ApiProperty({ type: String, example: '2026-12-31' })
    @Column()
    endDate: string;

    @ApiProperty({ type: Boolean, example: true })
    @Column()
    isActive: boolean;

    @OneToMany(
        'Application',
        'scholarship',
    )
    applications: Relation<Application[]>;
}