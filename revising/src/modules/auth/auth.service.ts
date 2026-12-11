import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import argon from 'argon2';
import { randomUUID } from 'node:crypto';
import { PrismaService } from '../../core/db/prisma.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import type { Roles } from '../../../generated/prisma/enums.js';
import type { JwtPayload } from './types/jwt-payload.js';

const REFRESH_TOKEN_TTL = '7d';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  async register(payload: RegisterDto) {
    const existUser = await this.prisma.user.findFirst({
      where: { phone: payload.phone },
    });

    if (existUser) {
      throw new ConflictException('User already exists with given phone');
    }

    const user = await this.prisma.user.create({
      data: {
        ...payload,
        password: await argon.hash(payload.password),
      },
    });

    return {
      success: true,
      message: 'User created successfully',
      ...(await this.issueTokens(user)),
    };
  }

  async login(payload: LoginDto) {
    const user = await this.prisma.user.findFirst({
      where: { phone: payload.phone },
    });

    // Same error for "no such user" and "wrong password", so the response
    // doesn't reveal which phone numbers are registered.
    if (!user || !(await argon.verify(user.password, payload.password))) {
      throw new UnauthorizedException('Invalid phone or password');
    }

    return {
      success: true,
      message: 'Logged in successfully',
      ...(await this.issueTokens(user)),
    };
  }

  async refresh(refreshToken: string) {
    let payload: JwtPayload;
    try {
      payload = await this.jwt.verifyAsync<JwtPayload>(refreshToken, {
        secret: this.refreshSecret,
      });
    } catch {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub },
    });

    // Only the latest refresh token is stored, so an old (already used) one fails here.
    if (
      !user?.refreshToken ||
      !(await argon.verify(user.refreshToken, refreshToken))
    ) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    return {
      success: true,
      message: 'Tokens refreshed',
      ...(await this.issueTokens(user)),
    };
  }

  /** Forgets the stored refresh token, so no refresh token of this user works any more. */
  async logout(userId: number) {
    await this.prisma.user.update({
      where: { id: userId },
      data: { refreshToken: null },
    });

    return { success: true, message: 'Logged out successfully' };
  }

  private get refreshSecret() {
    return this.config.getOrThrow<string>('JWT_REFRESH_SECRET');
  }

  /** Signs a new access + refresh pair and stores a hash of the refresh token (rotation). */
  private async issueTokens(user: { id: number; role: Roles }) {
    const payload: JwtPayload = { sub: user.id, role: user.role };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwt.signAsync(payload),
      // jwtid makes every refresh token unique, even two signed in the same second
      this.jwt.signAsync(payload, {
        secret: this.refreshSecret,
        jwtid: randomUUID(),
        expiresIn: REFRESH_TOKEN_TTL,
      }),
    ]);

    await this.prisma.user.update({
      where: { id: user.id },
      data: { refreshToken: await argon.hash(refreshToken) },
    });

    return { accessToken, refreshToken };
  }
}
