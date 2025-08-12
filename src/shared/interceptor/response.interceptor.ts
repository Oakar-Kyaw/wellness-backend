// src/common/interceptors/response.interceptor.ts
import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, any> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        const token: { access_token?: string, refresh_token?: string } = {}
        // If data is an object and has message property, extract it
        let message = data.message || 'Request successful';
        let responseData = data?.data || null;
        if(data?.access_token) token.access_token = data?.access_token
        if(data?.refresh_token) token.refresh_token = data?.refresh_token
        return {
          success: true,
          message,
          data: responseData,
          ...token
        };
      }),
    );
  }
}
