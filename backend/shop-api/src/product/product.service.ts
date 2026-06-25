import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { ProductRepository } from './product.repository'
import { CacheService } from '../common/cache/cache.service'
import { PaginatedResponseDto } from '../common/dto/pagination.dto'
import type { CreateProductDto, UpdateProductDto } from './dto/create-product.dto'

const CACHE_TTL = 60
const productKey = (id: string) => `product:${id}`
const productListKey = 'product:list'

@Injectable()
export class ProductService {
  private readonly logger = new Logger(ProductService.name)

  constructor(
    private readonly repo: ProductRepository,
    private readonly cache: CacheService,
  ) {}

  // Lesson 0007: Cache Aside - 读走缓存
  async findById(id: string) {
    return this.cache.getOrLoad(productKey(id), () => this.repo.findById(id), CACHE_TTL)
  }

  async list(page: number, pageSize: number) {
    const { items, total } = await this.repo.list(page, pageSize)
    return PaginatedResponseDto.of(items, total, page, pageSize)
  }

  async create(dto: CreateProductDto) {
    const product = await this.repo.create(dto)
    // 写操作：失效缓存
    await this.cache.del(productListKey)
    return product
  }

  async update(id: string, dto: UpdateProductDto) {
    try {
      const product = await this.repo.update(id, dto)
      // 失效：单条 + 列表
      await this.cache.del(productKey(id), productListKey)
      return product
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025') {
        throw new NotFoundException({ code: 'PRODUCT_NOT_FOUND', message: '商品不存在' })
      }
      throw err
    }
  }

  async delete(id: string) {
    try {
      await this.repo.delete(id)
      await this.cache.del(productKey(id), productListKey)
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025') {
        throw new NotFoundException({ code: 'PRODUCT_NOT_FOUND', message: '商品不存在' })
      }
      throw err
    }
  }
}