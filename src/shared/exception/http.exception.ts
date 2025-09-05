import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response, Request } from 'express';

// Interface for HttpException response
interface HttpExceptionResponse {
  message: string | string[];
  error?: string;
  statusCode?: number;
}

// Interface for standardized error response
interface ErrorResponse {
  success: false;
  error: string[];
  data: null;
  timestamp: string;
}

// Type guard for HttpExceptionResponse
function isHttpExceptionResponse(obj: unknown): obj is HttpExceptionResponse {
  return obj !== null && typeof obj === 'object' && 'message' in obj;
}

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    console.log('eception', exception);
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    let messages: string[] = [];

    console.log('🚨 Exception caught:', {
      type: exception?.constructor?.name,
      status,
      url: request.url,
      method: request.method,
    });

    if (exception instanceof HttpException) {
      // Declare response as unknown first
      const res: unknown = exception.getResponse();
      console.log('📝 Exception response:', res);

      if (typeof res === 'string') {
        messages = [res];
      } else if (isHttpExceptionResponse(res)) {
        if (Array.isArray(res.message)) {
          messages = res.message;
        } else if (typeof res.message === 'string') {
          messages = [
            res.message === 'Unexpected end of JSON input'
              ? 'Check Your Payload JSON Input'
              : res.message,
          ];
        } else {
          messages = [JSON.stringify(res)];
        }
      } else {
        messages = ['Unknown error format'];
      }
    } else if (exception instanceof Error) {
      console.log('🔴 Standard Error:', exception.message);
      messages = [exception.message];
    } else {
      console.log('❓ Unknown exception type:', exception);
      messages = ['Internal server error'];
    }

    // Enhanced logging for debugging (no `any`)
    if (process.env.NODE_ENV !== 'production') {
      console.error('🐛 Full exception details:', {
        exception,
        stack: exception instanceof Error ? exception.stack : 'No stack trace',
        // requestBody: request?.body,
        // requestParams: request?.params,
        // requestQuery: request?.query,
      });
    }

    const errorResponse: ErrorResponse = {
      success: false,
      error: messages,
      data: null,
      timestamp: new Date().toISOString(),
    };

    console.log('📤 Sending error response:', errorResponse);

    response.status(status).json(errorResponse);
  }
}
