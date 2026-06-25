import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common'
import Redis from 'ioredis'
import { config } from '../config/config'

// Lesson 0007: Cache Aside 模式工具
@Injectable()
export class CacheService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(CacheService.name)
  private readonly client: Redis

  constructor() {
    this.client = new Redis(config.REDIS_URL, {
      maxRetriesPerRequest: 3,
      lazyConnect: true,
    })
    this.client.on('error', (err) => this.logger.error('Redis error', err))
  }

  async onModuleInit() {
    await this.client.connect()
    this.logger.log('Redis connected')
  }

  async onModuleDestroy() {
    await this.client.quit()
  }

  async get<T>(key: string): Promise<T | null> {
    const raw = await this.client.get(key)
    return raw ? (JSON.parse(raw) as T) : null
  }

  async set(key: string, value: unknown, ttlSec = 60): Promise<void> {
    const jitter = Math.floor(Math.random() * 30)
    await this.client.set(key, JSON.stringify(value), 'EX', ttlSec + jitter)
  }

  async del(...keys: string[]): Promise<void> {
    if (keys.length === 0) return
    await this.client.del(...keys)
  }

  // 经典 Cache Aside 模式：未命中则调用 loader 加载
  async getOrLoad<T>(key: string, loader: () => Promise<T>, ttlSec = 60): Promise<T> {
    const cached = await this.get<T>(key)
    if (cached !== null) return cached
    const fresh = await loader()
    await this.set(key, fresh, ttlSec)
    return fresh
  }
}