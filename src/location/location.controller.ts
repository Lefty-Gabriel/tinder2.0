import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { LocationService } from './location.service';

@Controller('locations')
export class LocationController {
  constructor(private readonly locationService: LocationService) {}

  @Post()
  create(@Body() data: any) {
    return this.locationService.create(data);
  }

  @Get()
  findAll() {
    return this.locationService.findAll();
  }

  @Get(':userId')
  findOne(@Param('userId') userId: string) {
    return this.locationService.findOne(userId);
  }

  @Patch(':userId')
  update(@Param('userId') userId: string, @Body() data: any) {
    return this.locationService.update(userId, data);
  }

  @Delete(':userId')
  remove(@Param('userId') userId: string) {
    return this.locationService.remove(userId);
  }
}