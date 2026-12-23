import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import type { Application } from '../../applications/entities/application.entity.js';

@Entity('students')
    export class Student {
    @ApiProperty({ type: Number, example: 1 })
    @PrimaryGeneratedColumn()
    id: number;

    @ApiProperty({ type: String, example: 'María' })
    @Column()
    firstName: string;

    @ApiProperty({ type: String, example: 'Zambrano' })
    @Column()
    lastName: string;

    @ApiProperty({ type: String, example: '1312345678' })
    @Column()
    nationalId: string;

    @ApiProperty({ type: String, example: 'maria@live.uleam.edu.ec' })
    @Column({ unique: true })
    email: string;

    @ApiProperty({ type: Number, example: 20 })
    @Column()
    age: number;

    @ApiProperty({ type: String, example: 'Software' })
    @Column()
    career: string;

    @ApiProperty({ type: Number, example: 5 })
    @Column()
    semester: number;

    @ApiProperty({ type: Boolean, example: true })
    @Column()
    isActive: boolean;

    @ApiProperty({ type: Number, nullable: true, example: 3, description: 'Cuenta vinculada' })
    @Column({ type: 'integer', nullable: true, unique: true })
    userId: number | null;

    @OneToMany(
        'Application',
        'student',
    )
    applications: Relation<Application[]>;
}