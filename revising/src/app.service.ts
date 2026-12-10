import { Injectable } from '@nestjs/common';
import { PrismaService } from './core/db/prisma.service.js';

@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {}

  getUsers() {
    return [{ id: 1, name: 'Islombek' }];
  }
}
