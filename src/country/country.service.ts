import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCountryDto } from './dto/create-country.dto';
import { UpdateCountryDto } from './dto/update-country.dto';
import { ICountry } from './entities/country.entity';
import { v4 } from 'uuid';

@Injectable()
export class CountryService {
   country: ICountry[] = [];

  async create(createCountryDto: CreateCountryDto) {
    const newCountry = { id: v4(),...createCountryDto };
    this.country.push(newCountry);
    return this.country
  }

  async findAll() {
    return {
      statusCode: 200,
      message: 'success',
      data: this.country
    }
  }

  async findOne(id: string) {
    const countr = this.country.find((country: ICountry) => country.id === id);
    if (!countr) {
      throw new NotFoundException('User not found');
    }
    return {
      statusCode: 200,
      message: 'success',
      data: countr
    }
  }

  async update(id: string, UpdateCountryDto: UpdateCountryDto) {
    const index = this.country.findIndex((user: ICountry) => user.id === id);
    if (index === -1) {
      throw new NotFoundException('User not found');
    }
    this.country[index] = { id, ...UpdateCountryDto };
    return {
      statusCode: 200,
      message: 'success',
      data: this.country[index]
    }
  }

  async remove (id: string){
    const index = this.country.findIndex((user: ICountry) => user.id === id);
        if (index === -1) {
            throw new NotFoundException('User not found');
        }
        this.country.splice(index, 1);
        return {
            statusCode: 200,
            message: 'success',
            data: {}
        }
  }
}
