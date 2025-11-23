import { Module } from '@nestjs/common';
import { AlertsController } from './alerts.controller';
import { EmailModule } from '../email/email.module';

@Module({
  imports: [EmailModule],
  controllers: [AlertsController],
})
export class AlertsModule {}
