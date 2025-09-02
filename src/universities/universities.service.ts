import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { University } from './schemas/university.schema';
import { CreateUniversityDto } from './dto/create-university.dto';
import { UpdateUniversityDto } from './dto/update-university.dto';
import { getSuccessRes } from 'src/utils/getSuccesResponse';
import { ISuccessResponse } from 'src/interfaces/succes-response';

@Injectable()
export class UniversitiesService {
  constructor(
    @InjectModel(University.name) private universityModel: Model<University>,
  ) {}

  async create(dto: CreateUniversityDto): Promise<ISuccessResponse> {
    const university = await this.universityModel.create(dto);
    return getSuccessRes(university, 201);
  }

  async findAll(): Promise<ISuccessResponse> {
    return getSuccessRes(await this.universityModel.find());
  }

  async findOne(id: string): Promise<ISuccessResponse> {
    const uni = await this.universityModel.findById(id);
    if (!uni) throw new NotFoundException('University not found');
    return getSuccessRes(uni);
  }

  async update(
    id: string,
    dto: UpdateUniversityDto,
  ): Promise<ISuccessResponse> {
    const updated = await this.universityModel.findByIdAndUpdate(id, dto, {
      new: true,
    });
    if (!updated) throw new NotFoundException('University not found');
    return getSuccessRes(updated);
  }

  async remove(id: string): Promise<ISuccessResponse> {
    const deleted = await this.universityModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('University not found');
    return getSuccessRes({});
  }
}
