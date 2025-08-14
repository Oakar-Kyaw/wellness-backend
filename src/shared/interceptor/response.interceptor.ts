// src/common/interceptors/response.interceptor.ts
import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  UseInterceptors,
} from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// @Injectable()
// export class ResponseInterceptor<T> implements NestInterceptor<T, any> {
//   intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
//     return next.handle().pipe(
//       map((data) => {
//         const token: { access_token?: string, refresh_token?: string } = {}
//         // If data is an object and has message property, extract it
//         let message = data.message || 'Request successful';
//         let responseData = data?.data || null;
//         if(data?.access_token) token.access_token = data?.access_token
//         if(data?.refresh_token) token.refresh_token = data?.refresh_token
//         return {
//           success: true,
//           message,
//           data: responseData,
//           ...token
//         };
//       }),
//     );
//   }
//   sanitize_properties(desiredDto, data) {
//      return plainToInstance(desiredDto, data)
//   }
// }

interface ClassConstructor {
  new (...args: any[]): {};
}

export function Serialize(dto: ClassConstructor) {
  return UseInterceptors(new SerializeInterceptor(dto));
}

export class SerializeInterceptor implements NestInterceptor {
  constructor(private dto: ClassConstructor) {}

  intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<any> {
    return next.handle().pipe(
      map((data: any) => {
        const token: { access_token?: string; refresh_token?: string } = {};

        if (data?.access_token) token.access_token = data.access_token;
        if (data?.refresh_token) token.refresh_token = data.refresh_token;

        const transformed = plainToInstance(this.dto, data, {
          excludeExtraneousValues: true,
          enableImplicitConversion: true,
        });

        return {
          ...transformed,
          ...token,
        };
      }),
    );
  }
}
