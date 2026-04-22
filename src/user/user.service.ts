import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { Prisma } from '@prisma/client'

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.UserCreateInput) {
    return this.prisma.user.create({
      data,
      include: {
        profile: true,
        subscription: true,
      },
    })
  }

  async findAll() {
    return this.prisma.user.findMany({
      include: {
        profile: true,
        photos: true,
      },
    })
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        profile: true,
        photos: true,
        subscription: true,
      },
    })

    if (!user) {
      throw new NotFoundException('Usuario no encontrado')
    }

    return user
  }

  async update(id: string, data: Prisma.UserUpdateInput) {
    await this.findOne(id)

    return this.prisma.user.update({
      where: { id },
      data,
    })
  }

  async remove(id: string) {
    await this.findOne(id)

    return this.prisma.user.delete({
      where: { id },
    })
  }

  async findCandidates(currentUserId: string) {
    return this.prisma.user.findMany({
      where: {
        id: {
          not: currentUserId,
        },
      },
      include: {
        profile: true,
        photos: true,
      },
      take: 20,
    })
  }
}