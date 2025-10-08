import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './shared/exception/http.exception';
import { ValidationPipe, BadRequestException } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import compression from 'compression';
import { Request, Response, NextFunction } from 'express';
import { AppClusterService } from './shared/utils/server-cluster';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(
    compression() as unknown as (
      req: Request,
      res: Response,
      next: NextFunction,
    ) => void,
  );
  app.enableCors();
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      transform: true,
      errorHttpStatusCode: 400,
      exceptionFactory: (validationErrors) => {
        const messages = validationErrors.flatMap((error) =>
          Object.values(error.constraints ?? {}),
        );
        return new BadRequestException(messages);
      },
    }),
  );

  const options = new DocumentBuilder()
    .setTitle('Gym Backend API')
    .setDescription('API For Gym Backend')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Authorization',
        description: 'Enter JWT token',
        in: 'header',
      },
      'access-token',
    )
    .addServer('http://localhost:5000/', 'Local environment')
    .addServer('https://xxxxx.com/', 'Staging')
    .addServer('https://xxxxx.com/', 'Production')
    .addTag('All API')
    .build();

  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}

// Call app-cluster.service.ts here.
void AppClusterService.clusterize(bootstrap);
// bootstrap()
