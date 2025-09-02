import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({
  timestamps: true,
  versionKey: false,
})
export class Grade extends Document {
  @Prop({ required: true, unique: true })
  name: string;

  @Prop()
  level: number;
}

export const GradeSchema = SchemaFactory.createForClass(Grade);
