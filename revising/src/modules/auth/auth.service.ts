import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/db/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import argon from 'argon2';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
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
      message: 'User created successfully',
      accessToken: await this.jwt.signAsync({ sub: user.id, role: user.role }),
    };
  }
}
