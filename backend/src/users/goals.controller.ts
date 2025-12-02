import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { GoalsService } from './goals.service';

@Controller('goals')
export class GoalsController {
  constructor(private readonly goalsService: GoalsService) {}

  @Get(':userId')
  findByUser(@Param('userId') userId: string) {
    return this.goalsService.findByUser(userId);
  }

  @Post(':userId')
  create(@Param('userId') userId: string, @Body() body: any) {
    return this.goalsService.createForUser(userId, body);
  }
}
