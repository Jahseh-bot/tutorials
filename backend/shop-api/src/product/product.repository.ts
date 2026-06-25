import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import type { CreateProductDto, UpdateProductDto } from './dto/create-product.dto'

// 仓储层：纯数据访问，无业务逻辑
// Lesson 0003: 让 Service 与具体 ORM 细节解耦
@Injectable()
export class ProductRepository {
  constructor(private readonly prisma: PrismaService) {}

  findById(id: string) {
    return this.prisma.product.findUnique({ where: { id } })
  }

  list(page: number, pageSize: number) {
    return Promise.all([
      this.prisma.product.findMany({
        skip: (page - 1) * pageSize,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.product.count(),
    ]).then(([items, total]) => ({ items, total }))
  }

  create(data: CreateProductDto) {
    return this.prisma.product.create({ data })
  }

  update(id: string, data: UpdateProductDto) {
    return this.prisma.product.update({ where: { id }, data })
  }

  delete(id: string) {
    return this.prisma.product.delete({ where: { id } })
  }
}