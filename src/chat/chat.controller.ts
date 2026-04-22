import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { ChatService } from './chat.service';

@Controller('chats')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  create(@Body() data: any) {
    return this.chatService.create(data);
  }

  @Get()
  findAll() {
    return this.chatService.findAll();
  }

  @Get(':matchId')
  findByMatch(@Param('matchId') matchId: string) {
    return this.chatService.findByMatch(matchId);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.chatService.remove(id);
  }
}