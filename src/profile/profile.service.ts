import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ProfileService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.ProfileCreateInput) {
    return this.prisma.profile.create({
      data,
    });
  }

  async findAll() {
    return this.prisma.profile.findMany({
      include: {
        user: true,
      },
    });
  }

  async findOne(id: string) {
    const profile = await this.prisma.profile.findUnique({
      where: { id },
      include: {
        user: true,
      },
    });

    if (!profile) {
      throw new NotFoundException('Profile no encontrado');
    }

    return profile;
  }

  async update(id: string, data: Prisma.ProfileUpdateInput) {
    await this.findOne(id);

    return this.prisma.profile.update({
      where: { id },
      data,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.profile.delete({
      where: { id },
    });
  }
}