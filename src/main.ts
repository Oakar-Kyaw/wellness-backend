import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './shared/exception/http.exception';
import { ResponseInterceptor } from './shared/interceptor/response.interceptor';
import { ValidationPipe, BadRequestException } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //custom request response exception
  app.useGlobalInterceptors(new ResponseInterceptor());
  //custom http exception
  app.useGlobalFilters(new HttpExceptionFilter());
  // global exception error and non property field error
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,      
      forbidNonWhitelisted: true,  
      transform: true,
      errorHttpStatusCode: 400,
      exceptionFactory: (validationErrors) => {
        const messages = validationErrors.flatMap(error =>
          Object.values(error.constraints ?? {})
        );
        return new BadRequestException(messages);
      },
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
