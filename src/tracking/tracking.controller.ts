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
import { TrackingService } from './tracking.service.js';
import { CreateTrackingDto } from './dto/create-tracking.dto.js';
import { UpdateTrackingDto } from './dto/update-tracking.dto.js';
import { TrackingQueryDto } from './dto/tracking-query.dto.js';
import { Tracking } from './entities/tracking.entity.js';

@ApiTags('Seguimiento')
@Controller('tracking')
export class TrackingController {
    constructor(
        private readonly trackingService: TrackingService,
    ) {}

    @ApiBearerAuth()
    @ApiOperation({ summary: 'Registrar seguimiento (admin, reviewer)' })
    @ApiCreatedResponse({ type: Tracking })
    @ApiErrorResponses(400, 401, 403, 404)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ADMIN, UserRole.REVIEWER)
    @Post()
    create(@Body() dto: CreateTrackingDto) {
        return this.trackingService.create(dto);
    }

    @ApiOperation({ summary: 'Listar seguimientos con filtros, orden y paginación' })
    @ApiPaginatedResponse(Tracking)
    @ApiErrorResponses(400)
    @Get()
    findAll(@Query() query: TrackingQueryDto) {
        return this.trackingService.findAll(query);
    }

    @ApiOperation({ summary: 'Seguimiento de una solicitud' })
    @ApiOkResponse({ type: [Tracking] })
    @ApiErrorResponses(400)
    @Get('application/:applicationId')
    findByApplication(
        @Param('applicationId', ParseIntPipe) applicationId: number,
    ) {
        return this.trackingService.findByApplication(applicationId);
    }

    @ApiOperation({ summary: 'Consultar un seguimiento' })
    @ApiOkResponse({ type: Tracking })
    @ApiErrorResponses(400, 404)
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.trackingService.findOne(id);
    }

    @ApiBearerAuth()
    @ApiOperation({ summary: 'Actualizar seguimiento (admin, reviewer)' })
    @ApiOkResponse({ type: Tracking })
    @ApiErrorResponses(400, 401, 403, 404)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ADMIN, UserRole.REVIEWER)
    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateTrackingDto,
    ) {
        return this.trackingService.update(id, dto);
    }

    @ApiBearerAuth()
    @ApiOperation({ summary: 'Eliminar seguimiento (admin, reviewer)' })
    @ApiOkResponse({ schema: { example: { message: 'Seguimiento eliminado correctamente' } } })
    @ApiErrorResponses(401, 403, 404)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ADMIN, UserRole.REVIEWER)
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.trackingService.remove(id);
    }
}
