import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common'
import { Request, Response } from 'express'

interface ErrorResponseBody {
  code: string
  message: string
  details?: unknown
  traceId?: string
  timestamp: string
  path: string
}

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name)

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<Response>()
    const request = ctx.getRequest<Request & { id?: string }>()

    const status =
      exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR

    const code = this.resolveCode(exception)
    const message = this.resolveMessage(exception)
    const details = this.resolveDetails(exception)

    if (status >= 500) {
      this.logger.error(
        `${request.method} ${request.url} → ${status}`,
        exception instanceof Error ? exception.stack : String(exception),
      )
    }

    const body: ErrorResponseBody = {
      code,
      message,
      details,
      traceId: request.id,
      timestamp: new Date().toISOString(),
      path: request.url,
    }

    response.status(status).json(body)
  }

  private resolveCode(exception: unknown): string {
    if (exception instanceof HttpException) {
      const res = exception.getResponse()
      if (typeof res === 'object' && res !== null && 'code' in res) {
        return String((res as { code: unknown }).code)
      }
      const status = exception.getStatus()
      return this.httpStatusToCode(status)
    }
    return 'INTERNAL_ERROR'
  }

  private httpStatusToCode(status: number): string {
    const map: Record<number, string> = {
      400: 'BAD_REQUEST',
      401: 'UNAUTHORIZED',
      403: 'FORBIDDEN',
      404: 'NOT_FOUND',
      409: 'CONFLICT',
      422: 'UNPROCESSABLE',
      429: 'RATE_LIMITED',
    }
    return map[status] ?? `HTTP_${status}`
  }

  private resolveMessage(exception: unknown): string {
    if (exception instanceof HttpException) {
      const res = exception.getResponse()
      if (typeof res === 'string') return res
      if (typeof res === 'object' && res !== null && 'message' in res) {
        const msg = (res as { message: unknown }).message
        return Array.isArray(msg) ? msg.join('; ') : String(msg)
      }
    }
    return exception instanceof Error ? exception.message : 'Internal server error'
  }

  private resolveDetails(exception: unknown): unknown {
    if (exception instanceof HttpException) {
      const res = exception.getResponse()
      if (typeof res === 'object' && res !== null && 'details' in res) {
        return (res as { details: unknown }).details
      }
    }
    return undefined
  }
}