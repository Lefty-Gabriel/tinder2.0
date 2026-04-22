import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { SubscriptionService } from './subscription.service';

@Controller('subscriptions')
export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  @Post()
  create(@Body() data: any) {
    return this.subscriptionService.create(data);
  }

  @Get('user/:userId')
  findByUser(@Param('userId') userId: string) {
    return this.subscriptionService.findByUser(userId);
  }

  @Patch(':userId')
  update(@Param('userId') userId: string, @Body() data: any) {
    return this.subscriptionService.update(userId, data);
  }

  @Delete(':userId')
  remove(@Param('userId') userId: string) {
    return this.subscriptionService.remove(userId);
  }
}