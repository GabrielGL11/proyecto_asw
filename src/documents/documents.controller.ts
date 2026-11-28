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
import { DocumentsService } from './documents.service.js';
import { CreateDocumentDto } from './dto/create-document.dto.js';
import { DocumentsQueryDto } from './dto/documents-query.dto.js';
import { UpdateDocumentDto } from './dto/update-document.dto.js';
import { UpdateDocumentStatusDto } from './dto/update-document-status.dto.js';
import { ParseDocumentIdPipe } from './pipes/parse-document-id.pipe.js';
import { Document } from './entities/document.entity.js';

@ApiTags('Documentos')
@Controller('documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Registrar documento de una solicitud (JWT)' })
  @ApiCreatedResponse({ type: Document })
  @ApiErrorResponses(400, 401, 404)
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createDocumentDto: CreateDocumentDto) {
    return this.documentsService.create(createDocumentDto);
  }

  @ApiOperation({ summary: 'Listar documentos con filtros, orden y paginación' })
  @ApiPaginatedResponse(Document)
  @ApiErrorResponses(400)
  @Get()
  findAll(@Query() query: DocumentsQueryDto) {
    return this.documentsService.findAll(query);
  }

  @ApiOperation({ summary: 'Documentos de una solicitud' })
  @ApiOkResponse({ type: [Document] })
  @ApiErrorResponses(400)
  @Get('application/:applicationId')
  findByApplication(@Param('applicationId', ParseDocumentIdPipe) applicationId: number) {
    return this.documentsService.findByApplication(applicationId);
  }

  @ApiOperation({ summary: 'Consultar un documento' })
  @ApiOkResponse({ type: Document })
  @ApiErrorResponses(400, 404)
  @Get(':id')
  findOne(@Param('id', ParseDocumentIdPipe) id: number) {
    return this.documentsService.findOne(id);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar documento (admin, reviewer)' })
  @ApiOkResponse({ type: Document })
  @ApiErrorResponses(400, 401, 403, 404)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.REVIEWER)
  @Patch(':id')
  update(@Param('id', ParseDocumentIdPipe) id: number, @Body() updateDocumentDto: UpdateDocumentDto) {
    return this.documentsService.update(id, updateDocumentDto);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cambiar el estado del documento (admin, reviewer)' })
  @ApiOkResponse({ type: Document })
  @ApiErrorResponses(400, 401, 403, 404)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.REVIEWER)
  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseDocumentIdPipe) id: number,
    @Body() dto: UpdateDocumentStatusDto,
  ) {
    return this.documentsService.updateStatus(id, dto.status);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar documento (admin, reviewer)' })
  @ApiOkResponse({ schema: { example: { message: 'Documento eliminado correctamente' } } })
  @ApiErrorResponses(401, 403, 404)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.REVIEWER)
  @Delete(':id')
  remove(@Param('id', ParseDocumentIdPipe) id: number) {
    return this.documentsService.remove(id);
  }
}
