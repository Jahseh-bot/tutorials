import { Controller, Get, HttpException, HttpStatus } from '@nestjs/common'
import { ApiTags } from '@nestjs/swagger'
import { PrismaService } from '../prisma/prisma.service'

// Lesson 0006 + 0008: 健康检查
// liveness  = 进程是否还活着
// readiness = 依赖是否就绪（DB 连得上吗）
@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('live')
  live() {
    return { status: 'ok', timestamp: new Date().toISOString() }
  }

  @Get('ready')
  async ready() {
    const dbOk = await this.prisma.ping()
    if (!dbOk) {
      throw new HttpException(
        { code: 'DB_UNAVAILABLE', message: '数据库不可用' },
        HttpStatus.SERVICE_UNAVAILABLE,
      )
    }
    return { status: 'ok', dependencies: { database: 'up' }, timestamp: new Date().toISOString() }
  }
}