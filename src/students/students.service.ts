import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './entities/students.entity.js';
import { CreateStudentDto } from './dto/create-student.dto.js';
import { UpdateStudentDto } from './dto/update-student.dto.js';
import { StudentsQueryDto } from './dto/students-query.dto.js';
import {
    PG_REFERENCED_ROW_CODES,
    PG_UNIQUE_VIOLATION,
    toConflictIfPgCode,
} from '../common/db-errors.js';

@Injectable()
export class StudentsService {
    constructor(
        @InjectRepository(Student)
        private readonly studentsRepository: Repository<Student>,
    ) {}
    async create(dto: CreateStudentDto) {
        const student = this.studentsRepository.create(dto);
        try {
            return await this.studentsRepository.save(student);
        } catch (error) {
            throw toConflictIfPgCode(
                error,
                PG_UNIQUE_VIOLATION,
                'Ya existe un estudiante con ese correo',
            );
        }
    }
    async findAll(query: StudentsQueryDto, ownerId?: number) {
        const {
        search,
        career,
        semester,
        isActive,
        page = 1,
        limit = 10,
        sortBy = 'id',
        order = 'ASC',
        } = query;
        const allowedSortFields = [
        'id',
        'firstName',
        'lastName',
        'age',
        'semester',
        'career',
        ];
        const safeSortBy = allowedSortFields.includes(sortBy)
        ? sortBy
        : 'id';
        const qb = this.studentsRepository.createQueryBuilder('student');
        if (ownerId !== undefined) {
            qb.andWhere('student.userId = :ownerId', { ownerId });
        }
        if (search?.trim()) {
        qb.andWhere(
            `(
            student.firstName ILIKE :search
            OR student.lastName ILIKE :search
            OR student.email ILIKE :search
            OR student.nationalId ILIKE :search
            )`,
            { search: `%${search.trim()}%` },
        );
        }
        if (career?.trim()) {
        qb.andWhere('student.career ILIKE :career', {
            career: `%${career.trim()}%`,
        });
        }
        if (semester !== undefined) {
        qb.andWhere('student.semester = :semester', { semester });
        }
        if (isActive !== undefined) {
        qb.andWhere('student.isActive = :isActive', { isActive });
        }
        qb.orderBy(`student.${safeSortBy}`, order);
        qb.addOrderBy('student.id', 'ASC');
        qb.skip((page - 1) * limit);
        qb.take(limit);
        const [items, total] = await qb.getManyAndCount();
        return {
        items,
        meta: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
        };
    }
    async findByUser(userId: number) {
        const student = await this.studentsRepository.findOne({ where: { userId } });
        if (!student) {
            throw new NotFoundException('Tu cuenta aún no está vinculada a un estudiante');
        }
        return student;
    }

    async linkUser(id: number, userId: number | null) {
        const student = await this.findOne(id);
        student.userId = userId;
        try {
            return await this.studentsRepository.save(student);
        } catch (error) {
            const code = (error as { driverError?: { code?: string } }).driverError?.code;
            if (code === '23503') throw new NotFoundException('El usuario no existe');
            if (code === '23505') {
                throw new ConflictException('Esa cuenta ya está vinculada a otro estudiante');
            }
            throw error;
        }
    }

    async findOne(id: number, ownerId?: number) {
        const student = await this.studentsRepository.findOne({
        where: { id, ...(ownerId !== undefined && { userId: ownerId }) },
        });
        if (!student) {
        throw new NotFoundException(
            `No se encontró el estudiante con ID ${id}`,
        );
        }
        return student;
    }
    async update(id: number, dto: UpdateStudentDto) {
        const student = await this.findOne(id);
        Object.assign(student, dto);
        try {
            return await this.studentsRepository.save(student);
        } catch (error) {
            throw toConflictIfPgCode(
                error,
                PG_UNIQUE_VIOLATION,
                'Ya existe un estudiante con ese correo',
            );
        }
    }
    async remove(id: number) {
        const student = await this.findOne(id);
        try {
            await this.studentsRepository.remove(student);
        } catch (error) {
            throw toConflictIfPgCode(
                error,
                PG_REFERENCED_ROW_CODES,
                'No se puede eliminar: el estudiante tiene solicitudes asociadas',
            );
        }
        return {
            message: 'Estudiante eliminado correctamente',
        };
    }
}
