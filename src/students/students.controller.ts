import { ownerScope } from '../auth/owner-scope.js';
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { ApiErrorResponses } from '../common/swagger/api-errors.decorator.js';
import { ApiPaginatedResponse } from '../common/swagger/api-paginated-response.decorator.js';
import { UserRole } from '../users/user-role.enum.js';
import { StudentsService } from './students.service.js';
import { CreateStudentDto } from './dto/create-student.dto.js';
import { UpdateStudentDto } from './dto/update-student.dto.js';
import { StudentsQueryDto } from './dto/students-query.dto.js';
import { Student } from './entities/students.entity.js';
import { LinkStudentUserDto } from './dto/link-student-user.dto.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import type { AuthenticatedUser } from '../auth/authenticated-user.interface.js';

@ApiTags('Estudiantes')
@Controller('students')
export class StudentsController {
    constructor(
        private readonly studentsService: StudentsService,
    ) {}

    @ApiBearerAuth()
    @ApiOperation({ summary: 'Crear estudiante (admin, reviewer)' })
    @ApiCreatedResponse({ type: Student })
    @ApiErrorResponses(400, 401, 403, 409)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ADMIN, UserRole.REVIEWER)
    @Post()
    create(@Body() dto: CreateStudentDto) {
        return this.studentsService.create(dto);
    }

    @ApiOperation({ summary: 'Listar estudiantes con filtros, orden y paginación' })
    @ApiPaginatedResponse(Student)
    @ApiErrorResponses(400)
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Get()
    findAll(@Query() query: StudentsQueryDto, @CurrentUser() user: AuthenticatedUser) {
      return this.studentsService.findAll(query, ownerScope(user));
    }

    @ApiBearerAuth()
    @ApiOperation({ summary: 'Estudiante vinculado a la cuenta autenticada' })
    @ApiOkResponse({ type: Student })
    @ApiErrorResponses(401, 404)
    @UseGuards(JwtAuthGuard)
    @Get('me')
    findMine(@CurrentUser() user: AuthenticatedUser) {
        return this.studentsService.findByUser(user.id);
    }

    @ApiBearerAuth()
    @ApiOperation({ summary: 'Vincular una cuenta con un estudiante (admin)' })
    @ApiOkResponse({ type: Student })
    @ApiErrorResponses(400, 401, 403, 404, 409)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ADMIN)
    @Patch(':id/user')
    linkUser(@Param('id', ParseIntPipe) id: number, @Body() dto: LinkStudentUserDto) {
        return this.studentsService.linkUser(id, dto.userId);
    }

    @ApiOperation({ summary: 'Consultar un estudiante' })
    @ApiOkResponse({ type: Student })
    @ApiErrorResponses(400, 404)
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: AuthenticatedUser) {
      return this.studentsService.findOne(id, ownerScope(user));
    }

    @ApiBearerAuth()
    @ApiOperation({ summary: 'Actualizar estudiante (admin, reviewer)' })
    @ApiOkResponse({ type: Student })
    @ApiErrorResponses(400, 401, 403, 404, 409)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ADMIN, UserRole.REVIEWER)
    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateStudentDto,
    ) {
        return this.studentsService.update(id, dto);
    }

    @ApiBearerAuth()
    @ApiOperation({ summary: 'Eliminar estudiante (admin). 409 si tiene solicitudes' })
    @ApiOkResponse({ schema: { example: { message: 'Estudiante eliminado correctamente' } } })
    @ApiErrorResponses(401, 403, 404, 409)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ADMIN)
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.studentsService.remove(id);
    }
}
