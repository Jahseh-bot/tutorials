import { Body, Controller, Get, NotFoundException, Param, Post, UseGuards } from '@nestjs/common'
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger'
import { OrderService } from './order.service'
import { CreateOrderDto } from './dto/create-order.dto'
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard'
import { CurrentUser, type AuthenticatedUser } from '../common/decorators/current-user.decorator'

@ApiTags('orders')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrderController {
  constructor(private readonly orders: OrderService) {}

  @Post()
  create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateOrderDto) {
    return this.orders.create(user.id, dto)
  }

  @Get(':id')
  async findOne(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    const order = await this.orders.findById(id, user.id)
    if (!order) throw new NotFoundException({ code: 'ORDER_NOT_FOUND', message: '订单不存在' })
    return order
  }

  @Get()
  list(@CurrentUser() user: AuthenticatedUser) {
    return this.orders.listByUser(user.id)
  }
}