import { ArgumentsHost, BadRequestException, Catch } from '@nestjs/common';
import { BaseWsExceptionFilter, WsException } from '@nestjs/websockets';

// when a socket payload is not valid, the ValidationPipe throws a BadRequestException
// and the client only gets "Internal server error", so we send the real error message
@Catch(BadRequestException)
export class WsValidationFilter extends BaseWsExceptionFilter {
  catch(exception: BadRequestException, host: ArgumentsHost) {
    const res: any = exception.getResponse();
    super.catch(new WsException({ status: 'error', message: res.message }), host);
  }
}
