import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './shared/exception/http.exception';
//import { ResponseInterceptor } from './shared/interceptor/response.interceptor';
import { ValidationPipe, BadRequestException } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cookieParser());
  //Enables CORS with default settings
  app.enableCors();
  //custom request response exception
  // app.useGlobalInterceptors(new ResponseInterceptor());
  //for all undefined routes and custom http exception
  app.useGlobalFilters(new HttpExceptionFilter());
  // global exception error and non property field error
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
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
bootstrap();
