import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LocationService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.location.create({
      data: {
        lat: data.lat,
        lng: data.lng,
        user: {
          connect: {
            id: data.userId,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.location.findMany({
      include: {
        user: true,
      },
    });
  }

  async findOne(userId: string) {
    const location = await this.prisma.location.findUnique({
      where: { userId },
      include: {
        user: true,
      },
    });

    if (!location) {
      throw new NotFoundException('Location no encontrada');
    }

    return location;
  }

  async update(userId: string, data: any) {
    await this.findOne(userId);

    return this.prisma.location.update({
      where: { userId },
      data: {
        lat: data.lat,
        lng: data.lng,
      },
    });
  }

  async remove(userId: string) {
    await this.findOne(userId);

    return this.prisma.location.delete({
      where: { userId },
    });
  }
}