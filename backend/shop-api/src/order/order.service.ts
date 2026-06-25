import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
} from '@nestjs/common'
import { InjectQueue } from '@nestjs/bullmq'
import { Queue } from 'bullmq'
import { Prisma } from '@prisma/client'
import { PrismaService } from '../prisma/prisma.service'
import type { CreateOrderDto } from './dto/create-order.dto'

// Lesson 0003 事务 + Lesson 0007 队列
@Injectable()
export class OrderService {
  private readonly logger = new Logger(OrderService.name)

  constructor(
    private readonly prisma: PrismaService,
    @InjectQueue('orders') private readonly orderQueue: Queue,
  ) {}

  async create(userId: string, dto: CreateOrderDto) {
    if (!dto.items?.length) {
      throw new BadRequestException({ code: 'EMPTY_ORDER', message: '订单不能为空' })
    }

    const order = await this.prisma.$transaction(async (tx) => {
      const products = await tx.product.findMany({
        where: { id: { in: dto.items.map((i) => i.productId) } },
      })
      const productMap = new Map(products.map((p) => [p.id, p]))

      let total = new Prisma.Decimal(0)
      const orderItems: Prisma.OrderItemCreateWithoutOrderInput[] = []

      for (const item of dto.items) {
        const product = productMap.get(item.productId)
        if (!product) {
          throw new BadRequestException({
            code: 'PRODUCT_NOT_FOUND',
            message: `商品 ${item.productId} 不存在`,
          })
        }
        if (product.stock < item.quantity) {
          throw new ConflictException({
            code: 'INSUFFICIENT_STOCK',
            message: `${product.name} 库存不足`,
            details: { productId: product.id, available: product.stock, requested: item.quantity },
          })
        }
        total = total.plus(product.price.mul(item.quantity))
        orderItems.push({
          product: { connect: { id: product.id } },
          quantity: item.quantity,
          unitPrice: product.price,
        })
      }

      for (const item of dto.items) {
        const updated = await tx.product.updateMany({
          where: { id: item.productId, stock: { gte: item.quantity } },
          data: { stock: { decrement: item.quantity } },
        })
        if (updated.count === 0) {
          throw new ConflictException({
            code: 'STOCK_RACE_CONDITION',
            message: `${item.productId} 库存被并发修改`,
          })
        }
      }

      return tx.order.create({
        data: {
          userId,
          total,
          items: { create: orderItems },
        },
        include: { items: { include: { product: true } } },
      })
    })

    await this.orderQueue.add(
      'send-confirmation',
      { orderId: order.id, userId },
      { jobId: `confirm:${order.id}` },
    )

    this.logger.log({ orderId: order.id, userId, total: order.total.toString() }, 'order created')
    return order
  }

  findById(id: string, userId: string) {
    return this.prisma.order.findFirst({
      where: { id, userId },
      include: { items: { include: { product: true } } },
    })
  }

  listByUser(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: 'desc' },
    })
  }
}