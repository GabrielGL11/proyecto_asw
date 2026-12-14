import type { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export const SWAGGER_PATH = 'api/docs';

export function setupSwagger(app: INestApplication): void {
  const builder = new DocumentBuilder()
    .setTitle('API Sistema de Gestión de Becas ULEAM')
    .setDescription(
      'API REST para administrar estudiantes, becas, solicitudes, documentos ' +
        'y seguimiento. La autenticación es JWT (Bearer) y la autorización ' +
        'se basa en los roles student, reviewer y admin.',
    )
    .setVersion('1.0.0')
    .addBearerAuth({
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
      description:
        'Pega el accessToken devuelto por POST /auth/login (sin la palabra Bearer).',
    })
    .addServer(
      process.env.SWAGGER_LOCAL_URL?.trim() ||
        `http://localhost:${process.env.PORT ?? 5500}`,
      'Local',
    )
    const publicUrl = process.env.PUBLIC_API_URL?.trim();
    if (publicUrl) {
      builder.addServer(publicUrl, 'Producción');
    }
  const document = SwaggerModule.createDocument(app, builder.build());
  SwaggerModule.setup(SWAGGER_PATH, app, document, {
    jsonDocumentUrl: `${SWAGGER_PATH}-json`,
    swaggerOptions: { persistAuthorization: true },
  });
}
  