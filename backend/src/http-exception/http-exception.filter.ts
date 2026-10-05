import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from "@nestjs/common";
import { Response, Request } from "express";

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const statusCode = exception.getStatus();

    const res = exception.getResponse()

    response.status(statusCode).json({
      success: false,
      message: (res as any).message,
      statusCode: statusCode,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  };
};
