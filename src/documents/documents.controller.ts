import { ownerScope } from '../auth/owner-scope.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import type { AuthenticatedUser } from '../auth/authenticated-user.interface.js';
import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  StreamableFile,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { detectFileType } from './file-type.js';
import {
  ApiBearerAuth,
  ApiConsumes,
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
  @ApiOperation({ summary: 'Crear un documento subiendo un PDF o imagen (máx. 2 MB)' })
  @ApiConsumes('multipart/form-data')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 2 * 1024 * 1024, files: 1 } }))
  @Post('upload')
  upload(
    @UploadedFile() file: { buffer: Buffer } | undefined,
    @Body() dto: CreateDocumentDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    const fileType = file && detectFileType(file.buffer);
    if (!file || !fileType) {
      throw new BadRequestException('Adjunta un archivo PDF, PNG o JPG');
    }
    return this.documentsService.create(dto, ownerScope(user), { file: file.buffer, fileType });
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get(':id/file')
  async download(
    @Param('id', ParseDocumentIdPipe) id: number,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    const { file, fileType } = await this.documentsService.findFile(id, ownerScope(user));
    return new StreamableFile(file, { type: fileType, disposition: 'attachment' });
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Registrar documento de una solicitud (JWT)' })
  @ApiCreatedResponse({ type: Document })
  @ApiErrorResponses(400, 401, 404)
  @UseGuards(JwtAuthGuard)
  @Post()
  create(
    @Body() createDocumentDto: CreateDocumentDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    if (!createDocumentDto.url) {
      throw new BadRequestException('Agrega un enlace o sube un archivo');
    }
    return this.documentsService.create(createDocumentDto, ownerScope(user));
  }

  @ApiOperation({ summary: 'Listar documentos con filtros, orden y paginación' })
  @ApiPaginatedResponse(Document)
  @ApiErrorResponses(400)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get()
  findAll(@Query() query: DocumentsQueryDto, @CurrentUser() user: AuthenticatedUser) {
    return this.documentsService.findAll(query, ownerScope(user));
  }

  @ApiOperation({ summary: 'Documentos de una solicitud' })
  @ApiOkResponse({ type: [Document] })
  @ApiErrorResponses(400)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('application/:applicationId')
  findByApplication(@Param('applicationId', ParseDocumentIdPipe) applicationId: number, @CurrentUser() user: AuthenticatedUser) {
    return this.documentsService.findByApplication(applicationId, ownerScope(user));
  }

  @ApiOperation({ summary: 'Consultar un documento' })
  @ApiOkResponse({ type: Document })
  @ApiErrorResponses(400, 404)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id', ParseDocumentIdPipe) id: number, @CurrentUser() user: AuthenticatedUser) {
    return this.documentsService.findOne(id, ownerScope(user));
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
