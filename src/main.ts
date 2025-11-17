import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. Configuración Global de Pipes (Validaciones)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Elimina campos extra que no estén en el DTO
      forbidNonWhitelisted: true, // Lanza error si envían campos extra
      transform: true, // Convierte tipos (ej: string "1" a number 1)
    }),
  );

  // 2. Configuración de Swagger
  const config = new DocumentBuilder()
    .setTitle('API Notificaciones APSTI')
    .setDescription('Documentación de la API para gestión de estudiantes y notificaciones')
    .setVersion('1.0')
    .addBearerAuth() // Por si agregamos seguridad JWT luego
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document); // La documentación estará en /docs

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();