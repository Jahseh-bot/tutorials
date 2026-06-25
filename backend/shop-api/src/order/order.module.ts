import { Module } from '@nestjs/common'
import { BullModule } from '@nestjs/bullmq'
import { OrderController } from './order.controller'
import { OrderService } from './order.service'
import { OrderProcessor } from './processors/order.processor'

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'orders',
      defaultJobOptions: {
        attempts: 3,
        backoff: { type: 'exponential', delay: 1000 },
        removeOnComplete: { age: 3600, count: 1000 },
        removeOnFail: { age: 86400 },
      },
    }),
  ],
  controllers: [OrderController],
  providers: [OrderService, OrderProcessor],
})
export class OrderModule {}