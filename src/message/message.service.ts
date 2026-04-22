import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MessageService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    const { chatId, senderId, content } = data;

    
    const chat = await this.prisma.chat.findUnique({
      where: { id: chatId },
      include: {
        match: true,
      },
    });

    if (!chat) {
      throw new NotFoundException('Chat no existe');
    }

    
    const { user1Id, user2Id } = chat.match;

    if (senderId !== user1Id && senderId !== user2Id) {
      throw new BadRequestException('No perteneces a este chat');
    }

    return this.prisma.message.create({
      data: {
        chatId,
        senderId,
        content,
      },
    });
  }

  async findByChat(chatId: string) {
    return this.prisma.message.findMany({
      where: { chatId },
      orderBy: {
        createdAt: 'asc', 
      },
    });
  }

  async findOne(id: string) {
    const message = await this.prisma.message.findUnique({
      where: { id },
    });

    if (!message) {
      throw new NotFoundException('Mensaje no encontrado');
    }

    return message;
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.message.delete({
      where: { id },
    });
  }
}