import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { LikeService } from './like.service';

@Controller('likes')
export class LikeController {
  constructor(private readonly likeService: LikeService) {}

  @Post()
  create(@Body() data: any) {
    return this.likeService.create(data);
  }

  @Get()
  findAll() {
    return this.likeService.findAll();
  }

  @Get('sent/:userId')
  getSent(@Param('userId') userId: string) {
    return this.likeService.getSent(userId);
  }

  @Get('received/:userId')
  getReceived(@Param('userId') userId: string) {
    return this.likeService.getReceived(userId);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.likeService.remove(id);
  }
}