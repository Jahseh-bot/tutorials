import { Injectable, NestMiddleware } from '@nestjs/common'
import { NextFunction, Request, Response } from 'express'
import { v4 as uuidv4 } from 'uuid'

// Lesson 0006: traceId 中间件
// 每个请求分配唯一 ID，贯穿所有日志，便于定位问题。
@Injectable()
export class RequestContextMiddleware implements NestMiddleware {
  use(req: Request & { id?: string }, res: Response, next: NextFunction) {
    const traceId = (req.headers['x-request-id'] as string) || uuidv4()
    req.id = traceId
    res.setHeader('x-request-id', traceId)
    next()
  }
}