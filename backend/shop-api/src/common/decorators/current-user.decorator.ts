import { createParamDecorator, ExecutionContext } from '@nestjs/common'

export interface AuthenticatedUser {
  id: string
  email: string
  role: 'USER' | 'ADMIN'
}

// Lesson 0005: 提取当前登录用户
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthenticatedUser => {
    const req = ctx.switchToHttp().getRequest<{ user?: AuthenticatedUser }>()
    return req.user as AuthenticatedUser
  },
)