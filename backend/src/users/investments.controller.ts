import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { InvestmentsService } from './investments.service';

@Controller('investments')
export class InvestmentsController {
  constructor(private readonly investmentsService: InvestmentsService) {}

  @Get(':userId')
  findByUser(@Param('userId') userId: string) {
    return this.investmentsService.findByUser(userId);
  }

  @Post(':userId')
  create(@Param('userId') userId: string, @Body() body: any) {
    return this.investmentsService.createForUser(userId, body);
  }
}
