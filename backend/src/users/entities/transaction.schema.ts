import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export enum TransactionType {
  RECEITA = 'receita',
  DESPESA = 'despesa',
}

@Schema({ timestamps: true })
export class Transaction extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true })
  descricao: string;

  @Prop({ required: true })
  valor: number;

  @Prop({ required: true, enum: TransactionType })
  tipo: TransactionType;

  @Prop()
  data: Date;
}

export const TransactionSchema = SchemaFactory.createForClass(Transaction);
