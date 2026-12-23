import { ownerScope } from '../auth/owner-scope.js';
import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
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
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import type { AuthenticatedUser } from '../auth/authenticated-user.interface.js';
import { ApiErrorResponses } from '../common/swagger/api-errors.decorator.js';
import { ApiPaginatedResponse } from '../common/swagger/api-paginated-response.decorator.js';
import { UserRole } from '../users/user-role.enum.js';
import { ApplicationsService } from './applications.service.js';
import { UpdateApplicationUseCase } from './use-cases/update-application.use-case.js';
import { CreateApplicationDto } from './dto/create-application.dto.js';
import { ApplicationsQueryDto } from './dto/applications-query.dto.js';
import { UpdateApplicationDto } from './dto/update-application.dto.js';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto.js';
import { ParseApplicationIdPipe } from './pipes/parse-application-id.pipe.js';
import { Application } from './entities/application.entity.js';

@ApiTags('Solicitudes')
@Controller('applications')
export class ApplicationsController {
  constructor(
    private readonly applicationsService: ApplicationsService,
    private readonly updateApplicationUseCase: UpdateApplicationUseCase,
  ) {}

  // Cualquier usuario autenticado puede crear; queda como propietario.
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Crear solicitud (JWT). Queda con propietario' })
  @ApiCreatedResponse({ type: Application })
  @ApiErrorResponses(400, 401, 404, 409)
  @UseGuards(JwtAuthGuard)
  @Post()
  create(
    @Body() createApplicationDto: CreateApplicationDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.applicationsService.create(createApplicationDto, user);
  }

  @ApiOperation({ summary: 'Listar solicitudes con filtros, orden y paginación' })
  @ApiPaginatedResponse(Application)
  @ApiErrorResponses(400)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get()
  findAll(@Query() query: ApplicationsQueryDto, @CurrentUser() user: AuthenticatedUser) {
    return this.applicationsService.findAll(query, ownerScope(user));
  }

  @ApiOperation({ summary: 'Solicitudes de un estudiante' })
  @ApiOkResponse({ type: [Application] })
  @ApiErrorResponses(400)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('student/:studentId')
  findByStudent(@Param('studentId', ParseApplicationIdPipe) studentId: number, @CurrentUser() user: AuthenticatedUser) {
    return this.applicationsService.findByStudent(studentId, ownerScope(user));
  }

  @ApiOperation({ summary: 'Solicitudes de una beca' })
  @ApiOkResponse({ type: [Application] })
  @ApiErrorResponses(400)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('scholarship/:scholarshipId')
  findByScholarship(@Param('scholarshipId', ParseApplicationIdPipe) scholarshipId: number, @CurrentUser() user: AuthenticatedUser) {
    return this.applicationsService.findByScholarship(scholarshipId, ownerScope(user));
  }

  @ApiOperation({ summary: 'Consultar una solicitud' })
  @ApiOkResponse({ type: Application })
  @ApiErrorResponses(400, 404)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id', ParseApplicationIdPipe) id: number, @CurrentUser() user: AuthenticatedUser) {
    return this.applicationsService.findOne(id, ownerScope(user));
  }

  // Admin, revisor o propietario (la regla de propiedad vive en el caso de uso).
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar solicitud (admin, reviewer o propietario)' })
  @ApiOkResponse({ type: Application })
  @ApiErrorResponses(400, 401, 403, 404)
  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(
    @Param('id', ParseApplicationIdPipe) id: number,
    @Body() updateApplicationDto: UpdateApplicationDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.updateApplicationUseCase.execute(id, updateApplicationDto, user);
  }

  // Aprobar/rechazar es decisión institucional: no la puede tomar el solicitante.
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cambiar el estado de la solicitud (admin, reviewer)' })
  @ApiOkResponse({ type: Application })
  @ApiErrorResponses(400, 401, 403, 404)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.REVIEWER)
  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseApplicationIdPipe) id: number,
    @Body() dto: UpdateApplicationStatusDto,
  ) {
    return this.applicationsService.updateStatus(id, dto.status);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar solicitud (admin)' })
  @ApiOkResponse({ schema: { example: { message: 'Solicitud eliminada correctamente' } } })
  @ApiErrorResponses(401, 403, 404)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id', ParseApplicationIdPipe) id: number) {
    return this.applicationsService.remove(id);
  }
}
