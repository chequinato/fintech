import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { PlansService } from './plans.service';

@Controller('plans')
export class PlansController {
  constructor(private readonly plansService: PlansService) {}

  @Get(':userId')
  findByUser(@Param('userId') userId: string) {
    return this.plansService.findByUser(userId);
  }

  @Post(':userId')
  create(@Param('userId') userId: string, @Body() body: any) {
    return this.plansService.createForUser(userId, body);
  }
}
