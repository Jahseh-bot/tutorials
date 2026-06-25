import { Processor, WorkerHost } from '@nestjs/bullmq'
import { Logger } from '@nestjs/common'
import { Job } from 'bullmq'
import { PrismaService } from '../../prisma/prisma.service'

// Lesson 0007: BullMQ 消费者
// 演示：订单创建后异步发送确认通知
// 实际生产中这里会调邮件服务、推送服务等
@Processor('orders')
export class OrderProcessor extends WorkerHost {
  private readonly logger = new Logger(OrderProcessor.name)

  constructor(private readonly prisma: PrismaService) {
    super()
  }

  async process(job: Job<{ orderId: string; userId: string }>): Promise<void> {
    if (job.name !== 'send-confirmation') return

    const { orderId, userId } = job.data

    // Lesson 0007: 幂等性检查
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { user: true, items: { include: { product: true } } },
    })
    if (!order) {
      this.logger.warn({ orderId }, 'order not found, skipping')
      return
    }

    // 模拟发送邮件 / 推送
    this.logger.log(
      {
        orderId,
        userId,
        email: order.user.email,
        itemCount: order.items.length,
        total: order.total.toString(),
        attempt: job.attemptsMade + 1,
      },
      '📧 order confirmation sent',
    )

    // 真实场景：await this.emailService.send(...)
    // 失败会由 BullMQ 自动重试（指数退避）
  }
}