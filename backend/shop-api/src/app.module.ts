import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { LoggerModule } from 'nestjs-pino'
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core'
import { BullModule } from '@nestjs/bullmq'
import { PrismaModule } from './prisma/prisma.module'
import { HealthModule } from './health/health.module'
import { AuthModule } from './auth/auth.module'
import { UserModule } from './user/user.module'
import { ProductModule } from './product/product.module'
import { OrderModule } from './order/order.module'
import { CacheModule } from './common/cache/cache.module'
import { MetricsModule } from './common/metrics/metrics.module'
import { GlobalExceptionFilter } from './common/filters/global-exception.filter'
import { RequestContextMiddleware } from './common/middlewares/request-context.middleware'
import { MetricsInterceptor } from './common/interceptors/metrics.interceptor'
import { config } from './common/config/config'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, cache: true }),
    LoggerModule.forRoot({
      pinoHttp: {
        level: config.LOG_LEVEL,
        transport:
          config.NODE_ENV === 'development'
            ? { target: 'pino-pretty', options: { colorize: true, singleLine: true } }
            : undefined,
        redact: ['req.headers.authorization', 'req.headers.cookie'],
        genReqId: (req) => (req.headers['x-request-id'] as string) || undefined,
        customProps: () => ({ service: 'shop-api' }),
      },
    }),
    BullModule.forRoot({
      connection: { url: config.REDIS_URL },
    }),
    PrismaModule,
    CacheModule,
    MetricsModule,
    HealthModule,
    AuthModule,
    UserModule,
    ProductModule,
    OrderModule,
  ],
  providers: [
    { provide: APP_FILTER, useClass: GlobalExceptionFilter },
    { provide: APP_INTERCEPTOR, useClass: MetricsInterceptor },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestContextMiddleware).forRoutes('*')
  }
}