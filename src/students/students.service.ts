import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Student } from './schemas/student.schema';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { getSuccessRes } from 'src/utils/getSuccesResponse';
import { ISuccessResponse } from 'src/interfaces/succes-response';

@Injectable()
export class StudentsService {
  constructor(
    @InjectModel(Student.name) private studentModel: Model<Student>,
  ) {}

  async create(dto: CreateStudentDto): Promise<ISuccessResponse> {
    const exists = await this.studentModel.findOne({ email: dto.email });
    if (exists) throw new ConflictException('Email already exists');
    const student = await this.studentModel.create(dto);
    return getSuccessRes(student, 201);
  }

  async findAll(): Promise<ISuccessResponse> {
    const students = await this.studentModel.find().populate('groupId');
    return getSuccessRes(students);
  }

  async findOne(id: string): Promise<ISuccessResponse> {
    const student = await this.studentModel.findById(id).populate('groupId');
    if (!student) throw new NotFoundException('Student not found');
    return getSuccessRes(student);
  }

  async update(id: string, dto: UpdateStudentDto): Promise<ISuccessResponse> {
    const updated = await this.studentModel.findByIdAndUpdate(id, dto, {
      new: true,
    });
    if (!updated) throw new NotFoundException('Student not found');
    return getSuccessRes(updated);
  }

  async remove(id: string): Promise<ISuccessResponse> {
    const deleted = await this.studentModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('Student not found');
    return getSuccessRes({});
  }
}
