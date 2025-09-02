import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Country } from './schemas/country.schema';
import { CreateCountryDto } from './dto/create-country.dto';
import { UpdateCountryDto } from './dto/update-country.dto';
import { getSuccessRes } from 'src/utils/getSuccesResponse';
import { ISuccessResponse } from 'src/interfaces/succes-response';

@Injectable()
export class CountriesService {
  constructor(
    @InjectModel(Country.name) private readonly countryModel: Model<Country>,
  ) {}

  async create(dto: CreateCountryDto): Promise<ISuccessResponse> {
    const exists = await this.countryModel.findOne({ name: dto.name });
    if (exists) throw new ConflictException('Country already exists');
    const newCountry = await this.countryModel.create(dto);
    return getSuccessRes(newCountry, 201);
  }

  async findAll(): Promise<ISuccessResponse> {
    const countries = await this.countryModel.find();
    return getSuccessRes(countries);
  }

  async findOne(id: string): Promise<ISuccessResponse> {
    const country = await this.countryModel.findById(id);
    if (!country) throw new NotFoundException('Country not found');
    return getSuccessRes(country);
  }

  async update(id: string, dto: UpdateCountryDto): Promise<ISuccessResponse> {
    const updated = await this.countryModel.findByIdAndUpdate(id, dto, {
      new: true,
    });
    if (!updated) throw new NotFoundException('Country not found');
    return getSuccessRes(updated);
  }

  async remove(id: string): Promise<ISuccessResponse> {
    const deleted = await this.countryModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('Country not found');
    return getSuccessRes({});
  }
}
