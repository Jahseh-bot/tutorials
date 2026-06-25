import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger'
import helmet from 'helmet'
import { Logger } from 'nestjs-pino'
import { AppModule } from './app.module'
import { config } from './common/config/config'

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true })
  app.useLogger(app.get(Logger))

  app.use(helmet())
  app.enableCors({ origin: true, credentials: true })
  app.setGlobalPrefix('api')
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  )

  // Lesson 0008: 优雅停机
  app.enableShutdownHooks()

  // Lesson 0004: OpenAPI 文档
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Shop API')
    .setDescription('教学配套后端骨架')
    .setVersion('0.1.0')
    .addBearerAuth()
    .build()
  const document = SwaggerModule.createDocument(app, swaggerConfig)
  SwaggerModule.setup('docs', app, document)

  await app.listen(config.PORT)
  app.get(Logger).log(`🚀 Shop API running on http://localhost:${config.PORT}`)
  app.get(Logger).log(`📚 API docs at http://localhost:${config.PORT}/docs`)
}

bootstrap()