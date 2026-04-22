import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ChatService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    const { matchId } = data;

    
    const match = await this.prisma.match.findUnique({
      where: { id: matchId },
    });

    if (!match) {
      throw new NotFoundException('Match no existe');
    }

    
    const existingChat = await this.prisma.chat.findUnique({
      where: { matchId },
    });

    if (existingChat) {
      throw new BadRequestException('Ya existe un chat para este match');
    }

    return this.prisma.chat.create({
      data: {
        matchId,
      },
      include: {
        match: true,
      },
    });
  }

  async findAll() {
    return this.prisma.chat.findMany({
      include: {
        match: true,
        messages: true,
      },
    });
  }

  async findByMatch(matchId: string) {
    const chat = await this.prisma.chat.findUnique({
      where: { matchId },
      include: {
        match: true,
        messages: true,
      },
    });

    if (!chat) {
      throw new NotFoundException('Chat no encontrado');
    }

    return chat;
  }

  async remove(id: string) {
    const chat = await this.prisma.chat.findUnique({
      where: { id },
    });

    if (!chat) {
      throw new NotFoundException('Chat no encontrado');
    }

    return this.prisma.chat.delete({
      where: { id },
    });
  }
}