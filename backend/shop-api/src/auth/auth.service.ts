import { Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcrypt'
import { PrismaService } from '../prisma/prisma.service'

// Lesson 0005: JWT 双 token 模式
@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } })
    if (!user) {
      throw new UnauthorizedException({ code: 'INVALID_CREDENTIALS', message: '邮箱或密码错误' })
    }

    const ok = await bcrypt.compare(password, user.passwordHash)
    if (!ok) {
      throw new UnauthorizedException({ code: 'INVALID_CREDENTIALS', message: '邮箱或密码错误' })
    }

    return this.issueTokens(user.id, user.email, user.role)
  }

  async refresh(refreshToken: string) {
    try {
      const payload = await this.jwt.verifyAsync<{ sub: string; type: string }>(refreshToken, {
        secret: process.env.REFRESH_SECRET,
      })
      if (payload.type !== 'refresh') {
        throw new UnauthorizedException({ code: 'INVALID_TOKEN', message: '非刷新令牌' })
      }
      const user = await this.prisma.user.findUnique({ where: { id: payload.sub } })
      if (!user) {
        throw new UnauthorizedException({ code: 'USER_NOT_FOUND', message: '用户不存在' })
      }
      return this.issueTokens(user.id, user.email, user.role)
    } catch {
      throw new UnauthorizedException({ code: 'INVALID_TOKEN', message: '刷新令牌无效或已过期' })
    }
  }

  private async issueTokens(id: string, email: string, role: 'USER' | 'ADMIN') {
    const payload = { sub: id, email, role }

    const accessToken = await this.jwt.signAsync(payload, {
      expiresIn: process.env.JWT_EXPIRES_IN || '15m',
    })
    const refreshToken = await this.jwt.signAsync(
      { sub: id, type: 'refresh' },
      { secret: process.env.REFRESH_SECRET, expiresIn: process.env.REFRESH_EXPIRES_IN || '7d' },
    )

    return { accessToken, refreshToken }
  }
}