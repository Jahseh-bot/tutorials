import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { IsInt, IsOptional, Max, Min } from 'class-validator'

// Lesson 0004: 统一分页 DTO
export class OffsetPaginationDto {
  @ApiProperty({ required: false, default: 1, minimum: 1 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  page: number = 1

  @ApiProperty({ required: false, default: 20, minimum: 1, maximum: 100 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  pageSize: number = 20
}

export class PaginatedResponseDto<T> {
  @ApiProperty()
  items: T[]

  @ApiProperty()
  total: number

  @ApiProperty()
  page: number

  @ApiProperty()
  pageSize: number

  @ApiProperty()
  hasMore: boolean

  static of<T>(items: T[], total: number, page: number, pageSize: number): PaginatedResponseDto<T> {
    const dto = new PaginatedResponseDto<T>()
    dto.items = items
    dto.total = total
    dto.page = page
    dto.pageSize = pageSize
    dto.hasMore = page * pageSize < total
    return dto
  }
}