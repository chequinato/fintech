import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Goal } from './entities/goal.schema';

@Injectable()
export class GoalsService {
  constructor(@InjectModel(Goal.name) private readonly goalModel: Model<Goal>) {}

  findByUser(userId: string) {
    return this.goalModel.find({ userId }).exec();
  }

  createForUser(userId: string, data: Partial<Goal>) {
    const created = new this.goalModel({ ...data, userId });
    return created.save();
  }
}
