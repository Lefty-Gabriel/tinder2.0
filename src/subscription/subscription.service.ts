import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SubscriptionService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    const { userId, plan } = data;

    // 🔍 evitar duplicado
    const existing = await this.prisma.subscription.findUnique({
      where: { userId },
    });

    if (existing) {
      throw new BadRequestException('El usuario ya tiene suscripción');
    }

    return this.prisma.subscription.create({
      data: {
        userId,
        plan,
        messageLimit: this.getMessageLimit(plan),
      },
    });
  }

  async findByUser(userId: string) {
    const sub = await this.prisma.subscription.findUnique({
      where: { userId },
    });

    if (!sub) {
      throw new NotFoundException('Suscripción no encontrada');
    }

    return sub;
  }

  async update(userId: string, data: any) {
    await this.findByUser(userId);

    return this.prisma.subscription.update({
      where: { userId },
      data: {
        plan: data.plan,
        messageLimit: this.getMessageLimit(data.plan),
      },
    });
  }

  async remove(userId: string) {
    await this.findByUser(userId);

    return this.prisma.subscription.delete({
      where: { userId },
    });
  }

  // 🔥 lógica central
  private getMessageLimit(plan: string) {
    switch (plan) {
      case 'FREE':
        return 50;
      case 'GOLD':
        return 9999;
      default:
        return 50;
    }
  }
}