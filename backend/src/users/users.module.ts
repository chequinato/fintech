import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Plan, PlanSchema } from './entities/plan.schema';
import { Goal, GoalSchema } from './entities/goal.schema';
import { Investment, InvestmentSchema } from './entities/investiment.schema';
import { Transaction, TransactionSchema } from './entities/transaction.schema';
import { User, UserSchema } from './entities/user.schema';

import { PlansService } from './plans.service';
import { GoalsService } from './goals.service';
import { InvestmentsService } from './investments.service';
import { TransactionsService } from './transactions.service';

import { PlansController } from './plans.controller';
import { GoalsController } from './goals.controller';
import { InvestmentsController } from './investments.controller';
import { TransactionsController } from './transactions.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },        // ← FALTAVA!!!!
      { name: Plan.name, schema: PlanSchema },
      { name: Goal.name, schema: GoalSchema },
      { name: Investment.name, schema: InvestmentSchema },
      { name: Transaction.name, schema: TransactionSchema },
    ]),
  ],
  controllers: [
    PlansController,
    GoalsController,
    InvestmentsController,
    TransactionsController,
  ],
  providers: [
    PlansService,
    GoalsService,
    InvestmentsService,
    TransactionsService,
  ],
})
export class UsersModule {}
