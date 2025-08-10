import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();
    let status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    let message: string | object =
      exception instanceof HttpException
        ? exception.getResponse()
        : 'Internal server error';
    console.log("error", exception)
    // Normalize message to array of strings
    if (typeof message === 'string') {
      message = [message];
    }else if (typeof message === 'object' && message !== null) {
      // Sometimes message is an object with 'message' property
      if ('message' in message) {
        const innerMessage = (message as any).message;
        if (typeof innerMessage === 'string') {
          message = [innerMessage];
        } else if (Array.isArray(innerMessage)) {
          message = innerMessage;
        } else {
          message = [JSON.stringify(innerMessage)];
        }
      } else {
        message = [JSON.stringify(message)];
      }
    } else {
      message = ['Unknown error'];
    }
    response.status(status).json({
      success: false,
      error: message,
      data: null,
    });
  }
}
