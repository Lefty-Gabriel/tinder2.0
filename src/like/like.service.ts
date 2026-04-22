import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LikeService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    const { fromUserId, toUserId, type } = data;

    if (fromUserId === toUserId) {
      throw new BadRequestException('No puedes darte like a ti mismo');
    }

    
    const existing = await this.prisma.like.findUnique({
      where: {
        fromUserId_toUserId: {
          fromUserId,
          toUserId,
        },
      },
    });

    let like;

    if (existing) {
      
      like = await this.prisma.like.update({
        where: {
          fromUserId_toUserId: {
            fromUserId,
            toUserId,
          },
        },
        data: { type },
      });
    } else {
      
      like = await this.prisma.like.create({
        data: {
          fromUserId,
          toUserId,
          type,
        },
      });
    }

    
    if (type === 'LIKE' || type === 'SUPERLIKE') {
      const reverse = await this.prisma.like.findUnique({
        where: {
          fromUserId_toUserId: {
            fromUserId: toUserId,
            toUserId: fromUserId,
          },
        },
      });

      if (reverse && (reverse.type === 'LIKE' || reverse.type === 'SUPERLIKE')) {
        
        const existingMatch = await this.prisma.match.findFirst({
          where: {
            OR: [
              { user1Id: fromUserId, user2Id: toUserId },
              { user1Id: toUserId, user2Id: fromUserId },
            ],
          },
        });

        if (!existingMatch) {
          await this.prisma.match.create({
            data: {
              user1Id: fromUserId,
              user2Id: toUserId,
            },
          });
        }
      }
    }

    return like;
  }

  async findAll() {
    return this.prisma.like.findMany();
  }

  async getSent(userId: string) {
    return this.prisma.like.findMany({
      where: { fromUserId: userId },
    });
  }

  async getReceived(userId: string) {
    return this.prisma.like.findMany({
      where: { toUserId: userId },
    });
  }

  async remove(id: string) {
    return this.prisma.like.delete({
      where: { id },
    });
  }
}