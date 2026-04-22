import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MatchService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.match.findMany({
      include: {
        chat: true,
      },
    });
  }

  async findOne(id: string) {
    const match = await this.prisma.match.findUnique({
      where: { id },
      include: {
        chat: true,
      },
    });

    if (!match) {
      throw new NotFoundException('Match no encontrado');
    }

    return match;
  }

  async findByUser(userId: string) {
    return this.prisma.match.findMany({
      where: {
        OR: [
          { user1Id: userId },
          { user2Id: userId },
        ],
      },
      include: {
        chat: true,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.match.delete({
      where: { id },
    });
  }
}