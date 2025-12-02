import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Plan } from './entities/plan.schema';

@Injectable()
export class PlansService {
  constructor(@InjectModel(Plan.name) private readonly planModel: Model<Plan>) {}

  findByUser(userId: string) {
    return this.planModel.find({ userId }).exec();
  }

  createForUser(userId: string, data: Partial<Plan>) {
    const created = new this.planModel({ ...data, userId });
    return created.save();
  }
}
