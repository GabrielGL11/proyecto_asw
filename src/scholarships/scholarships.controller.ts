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
import { ApiErrorResponses } from '../common/swagger/api-errors.decorator.js';
import { ApiPaginatedResponse } from '../common/swagger/api-paginated-response.decorator.js';
import { UserRole } from '../users/user-role.enum.js';
import { ScholarshipsService } from './scholarships.service.js';
import { CreateScholarshipDto } from './dto/create-scholarship.dto.js';
import { UpdateScholarshipDto } from './dto/update-scholarship.dto.js';
import { ScholarshipsQueryDto } from './dto/scholarships-query.dto.js';
import { ParseScholarshipIdPipe } from './pipes/parse-scholarship-id.pipe.js';
import { Scholarship } from './entities/scholarship.entity.js';

@ApiTags('Becas')
@Controller('scholarships')
export class ScholarshipsController {
    constructor(
        private readonly scholarshipsService: ScholarshipsService,
    ) {}

    @ApiOperation({ summary: 'Listar becas con filtros, orden y paginación' })
    @ApiPaginatedResponse(Scholarship)
    @ApiErrorResponses(400)
    @Get()
    findAll(@Query() query: ScholarshipsQueryDto) {
        return this.scholarshipsService.findAll(query);
    }

    @ApiOperation({ summary: 'Consultar una beca' })
    @ApiOkResponse({ type: Scholarship })
    @ApiErrorResponses(400, 404)
    @Get(':id')
    findOne(@Param('id', ParseScholarshipIdPipe) id: number) {
        return this.scholarshipsService.findOne(id);
    }

    @ApiBearerAuth()
    @ApiOperation({ summary: 'Crear beca (admin)' })
    @ApiCreatedResponse({ type: Scholarship })
    @ApiErrorResponses(400, 401, 403)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ADMIN)
    @Post()
    create(@Body() createScholarshipDto: CreateScholarshipDto) {
        return this.scholarshipsService.create(createScholarshipDto);
    }

    @ApiBearerAuth()
    @ApiOperation({ summary: 'Actualizar beca (admin)' })
    @ApiOkResponse({ type: Scholarship })
    @ApiErrorResponses(400, 401, 403, 404)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ADMIN)
    @Patch(':id')
    update(
        @Param('id', ParseScholarshipIdPipe) id: number,
        @Body() updateScholarshipDto: UpdateScholarshipDto,
    ) {
        return this.scholarshipsService.update(id, updateScholarshipDto);
    }

    @ApiBearerAuth()
    @ApiOperation({ summary: 'Eliminar beca (admin). 409 si tiene solicitudes' })
    @ApiOkResponse({ type: Scholarship, description: 'Beca eliminada (se devuelve el registro eliminado)' })
    @ApiErrorResponses(401, 403, 404, 409)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ADMIN)
    @Delete(':id')
    remove(@Param('id', ParseScholarshipIdPipe) id: number) {
        return this.scholarshipsService.remove(id);
    }
}
