import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { MediaService } from './media.service';

@Controller('media')
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Post()
  create(@Body() data: any) {
    return this.mediaService.create(data);
  }

  @Get('user/:userId')
  findByUser(@Param('userId') userId: string) {
    return this.mediaService.findByUser(userId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() data: any) {
    return this.mediaService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.mediaService.remove(id);
  }
}