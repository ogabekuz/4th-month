import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({
  timestamps: true,
  versionKey: false,
})
export class Country extends Document {
  @Prop({ required: true, unique: true })
  name: string;

  @Prop({ required: true })
  code: string; // misol: UZ, US, RU
}

export const CountrySchema = SchemaFactory.createForClass(Country);
