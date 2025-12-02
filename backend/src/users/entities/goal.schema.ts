import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Goal extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true })
  nome: string;

  @Prop({ required: true })
  objetivo: number;

  @Prop({ default: 0 })
  atual: number;

  @Prop()
  deadline: Date;
}

export const GoalSchema = SchemaFactory.createForClass(Goal);
