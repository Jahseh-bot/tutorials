import { Injectable } from '@nestjs/common'
import { Counter, Histogram, Registry, collectDefaultMetrics } from 'prom-client'

// Lesson 0006: Prometheus 指标
// RED 方法：Rate / Errors / Duration
@Injectable()
export class MetricsService {
  readonly registry: Registry

  readonly httpDuration: Histogram<string>
  readonly httpErrors: Counter<string>

  constructor() {
    this.registry = new Registry()
    collectDefaultMetrics({ register: this.registry })

    this.httpDuration = new Histogram({
      name: 'http_request_duration_seconds',
      help: 'HTTP request duration in seconds',
      labelNames: ['method', 'route', 'status_code'],
      buckets: [0.005, 0.01, 0.05, 0.1, 0.5, 1, 2, 5],
      registers: [this.registry],
    })

    this.httpErrors = new Counter({
      name: 'http_request_errors_total',
      help: 'HTTP requests with status >= 500',
      labelNames: ['method', 'route', 'status_code'],
      registers: [this.registry],
    })
  }
}