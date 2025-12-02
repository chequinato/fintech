import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { TransactionsService } from './transactions.service';

@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Get(':userId')
  findByUser(@Param('userId') userId: string) {
    return this.transactionsService.findByUser(userId);
  }

  @Post(':userId')
  create(@Param('userId') userId: string, @Body() body: any) {
    return this.transactionsService.createForUser(userId, body);
  }
}
