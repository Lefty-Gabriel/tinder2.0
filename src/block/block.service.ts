import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BlockService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    const { blockerId, blockedId } = data;

    if (blockerId === blockedId) {
      throw new BadRequestException('No puedes bloquearte a ti mismo');
    }

    // 🔍 verificar duplicado
    const existing = await this.prisma.block.findUnique({
      where: {
        blockerId_blockedId: {
          blockerId,
          blockedId,
        },
      },
    });

    if (existing) {
      throw new BadRequestException('Ya está bloqueado');
    }

    return this.prisma.block.create({
      data: {
        blockerId,
        blockedId,
      },
    });
  }

  async getUserBlocks(userId: string) {
    return this.prisma.block.findMany({
      where: {
        OR: [
          { blockerId: userId },
          { blockedId: userId },
        ],
      },
    });
  }

  async remove(data: any) {
    const { blockerId, blockedId } = data;

    return this.prisma.block.delete({
      where: {
        blockerId_blockedId: {
          blockerId,
          blockedId,
        },
      },
    });
  }
}