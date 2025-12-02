import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Investment } from './entities/investiment.schema';

@Injectable()
export class InvestmentsService {
  constructor(@InjectModel(Investment.name) private readonly investmentModel: Model<Investment>) {}

  findByUser(userId: string) {
    return this.investmentModel.find({ userId }).exec();
  }

  createForUser(userId: string, data: Partial<Investment>) {
    const created = new this.investmentModel({ ...data, userId });
    return created.save();
  }
}
