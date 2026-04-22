import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MediaService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.media.create({
      data: {
        url: data.url,
        type: data.type,
        order: data.order,
        user: {
          connect: {
            id: data.userId,
          },
        },
      },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.media.findMany({
      where: { userId },
      orderBy: {
        order: 'asc',
      },
    });
  }

  async update(id: string, data: any) {
    await this.findOne(id);

    return this.prisma.media.update({
      where: { id },
      data: {
        url: data.url,
        type: data.type,
        order: data.order,
      },
    });
  }

  async findOne(id: string) {
    const media = await this.prisma.media.findUnique({
      where: { id },
    });

    if (!media) {
      throw new NotFoundException('Media no encontrada');
    }

    return media;
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.media.delete({
      where: { id },
    });
  }
}