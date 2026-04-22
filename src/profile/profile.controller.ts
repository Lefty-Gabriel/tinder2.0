import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { Prisma } from '@prisma/client';

@Controller('profiles')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Post()
  create(@Body() data: Prisma.ProfileCreateInput) {
    return this.profileService.create(data);
  }

  @Get()
  findAll() {
    return this.profileService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.profileService.findOne(id);
  }

  @Patch(':id') // 👈 cambio aquí
  update(@Param('id') id: string, @Body() data: Prisma.ProfileUpdateInput) {
    return this.profileService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.profileService.remove(id);
  }
}