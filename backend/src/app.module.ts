import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { IaModule } from './ia/ia.module';
import { EmailModule } from './email/email.module';
import { AlertsModule } from './alerts/alerts.module';

@Module({
  imports: [IaModule, EmailModule, AlertsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
