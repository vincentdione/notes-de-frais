import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configuration CORS
  app.enableCors({
    origin: 'http://localhost:5173',
    credentials: true,
  });

  // Configuration Swagger STRICT
  const config = new DocumentBuilder()
    .setTitle('API Backend Monorepo')
    .setDescription('API NestJS avec TypeORM et SQLite - Documentation Swagger stricte')
    .setVersion('1.0')
    .addTag('hello', 'Endpoints Hello World')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log('Application démarrée sur http://localhost:3000');
  console.log('Documentation Swagger disponible sur http://localhost:3000/api');
}

bootstrap();
