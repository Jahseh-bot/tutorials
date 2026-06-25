import { SetMetadata } from '@nestjs/common'
import type { Role } from '@prisma/client'

export const ROLES_KEY = 'roles'

// Lesson 0005: 角色装饰器
// 用法：@Roles('ADMIN') 标记需要管理员权限的接口
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles)