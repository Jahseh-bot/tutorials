import { ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  handleRequest<TUser = unknown>(err: unknown, user: TUser | false): TUser {
    if (err || !user) {
      throw err || new UnauthorizedException({ code: 'UNAUTHORIZED', message: '认证失败' })
    }
    return user
  }

  canActivate(context: ExecutionContext) {
    return super.canActivate(context)
  }
}