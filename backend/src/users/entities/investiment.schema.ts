import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Investment extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true })
  nome: string;

  @Prop({ required: true })
  valor: number;

  @Prop({ required: true })
  prazoMeses: number;
}

export const InvestmentSchema = SchemaFactory.createForClass(Investment);
