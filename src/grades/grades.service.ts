import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Grade } from './schemas/grade.schema';
import { CreateGradeDto } from './dto/create-grade.dto';
import { UpdateGradeDto } from './dto/update-grade.dto';
import { getSuccessRes } from 'src/utils/getSuccesResponse';
import { ISuccessResponse } from 'src/interfaces/succes-response';

@Injectable()
export class GradesService {
  constructor(@InjectModel(Grade.name) private gradeModel: Model<Grade>) {}

  async create(dto: CreateGradeDto): Promise<ISuccessResponse> {
    const exists = await this.gradeModel.findOne({ name: dto.name });
    if (exists) throw new ConflictException('Grade already exists');
    const grade = await this.gradeModel.create(dto);
    return getSuccessRes(grade, 201);
  }

  async findAll(): Promise<ISuccessResponse> {
    return getSuccessRes(await this.gradeModel.find());
  }

  async findOne(id: string): Promise<ISuccessResponse> {
    const grade = await this.gradeModel.findById(id);
    if (!grade) throw new NotFoundException('Grade not found');
    return getSuccessRes(grade);
  }

  async update(id: string, dto: UpdateGradeDto): Promise<ISuccessResponse> {
    const updated = await this.gradeModel.findByIdAndUpdate(id, dto, {
      new: true,
    });
    if (!updated) throw new NotFoundException('Grade not found');
    return getSuccessRes(updated);
  }

  async remove(id: string): Promise<ISuccessResponse> {
    const deleted = await this.gradeModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('Grade not found');
    return getSuccessRes({});
  }
}
