import { Body, Controller, Delete, Get, Param, Post, Put, Query, UseGuards } from '@nestjs/common'
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger'
import { ProductService } from './product.service'
import { CreateProductDto, UpdateProductDto } from './dto/create-product.dto'
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard'
import { RolesGuard } from '../common/guards/roles.guard'
import { Roles } from '../common/decorators/roles.decorator'
import { PaginatedResponseDto, OffsetPaginationDto } from '../common/dto/pagination.dto'

@ApiTags('products')
@Controller('products')
export class ProductController {
  constructor(private readonly products: ProductService) {}

  @Get()
  list(@Query() pagination: OffsetPaginationDto) {
    return this.products.list(pagination.page, pagination.pageSize)
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.products.findById(id)
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  create(@Body() dto: CreateProductDto) {
    return this.products.create(dto)
  }

  @Put(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  update(@Param('id') id: string, @Body() dto: UpdateProductDto) {
    return this.products.update(id, dto)
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  async remove(@Param('id') id: string) {
    await this.products.delete(id)
    return { id }
  }
}

// 帮助 Swagger 推断 PaginatedResponseDto
export type _ = PaginatedResponseDto<unknown>