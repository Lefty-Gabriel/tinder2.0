import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { BlockService } from './block.service';

@Controller('blocks')
export class BlockController {
  constructor(private readonly blockService: BlockService) {}

  @Post()
  create(@Body() data: any) {
    return this.blockService.create(data);
  }

  @Get('user/:userId')
  getUserBlocks(@Param('userId') userId: string) {
    return this.blockService.getUserBlocks(userId);
  }

  @Delete()
  remove(@Body() data: any) {
    return this.blockService.remove(data);
  }
}