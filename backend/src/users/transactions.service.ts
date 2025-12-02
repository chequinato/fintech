import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Transaction } from './entities/transaction.schema';

@Injectable()
export class TransactionsService {
  constructor(@InjectModel(Transaction.name) private readonly transactionModel: Model<Transaction>) {}

  findByUser(userId: string) {
    return this.transactionModel.find({ userId }).exec();
  }

  createForUser(userId: string, data: Partial<Transaction>) {
    const created = new this.transactionModel({ ...data, userId });
    return created.save();
  }
}
