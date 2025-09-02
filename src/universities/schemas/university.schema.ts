import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true, versionKey: false })
export class University extends Document {
  @Prop({ required: true })
  name: string;

  @Prop()
  location: string;

  @Prop()
  foundedYear: number;
}

export const UniversitySchema = SchemaFactory.createForClass(University);
