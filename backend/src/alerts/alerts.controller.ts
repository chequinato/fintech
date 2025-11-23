import { Body, Controller, Post } from '@nestjs/common';
import { EmailService } from '../email/email.service';

class HighExpensesDto {
  email!: string;
  totalReceitas!: number;
  totalDespesas!: number;
}

class HighProfitDto {
  email!: string;
  totalReceitas!: number;
  lucro!: number;
}

@Controller('alerts')
export class AlertsController {
  constructor(private readonly emailService: EmailService) {}

  @Post('high-expenses')
  async highExpenses(@Body() body: HighExpensesDto) {
    await this.emailService.enviarAlertaGastosAltos(
      body.email,
      Number(body.totalDespesas ?? 0),
      Number(body.totalReceitas ?? 0),
    );
    return { ok: true };
  }

  @Post('high-profit')
  async highProfit(@Body() body: HighProfitDto) {
    await this.emailService.enviarAlertaLucroAlto(
      body.email,
      Number(body.lucro ?? 0),
      Number(body.totalReceitas ?? 0),
    );
    return { ok: true };
  }
}
