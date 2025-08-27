import { HttpException, Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { InjectModel } from '@nestjs/sequelize';
import { StudentModel } from './entities/student.entity';
import { UniversitiesService } from 'src/universities/universities.service';
import { ISuccesRes } from 'src/interfaces/succes-Res';
import { getSuccessRes } from 'src/utils/get-successRes';
import { UniversityModel } from 'src/universities/entities/university.entity';

@Injectable()
export class StudentsService {
	constructor(
		@InjectModel(StudentModel) private readonly studentModel: typeof StudentModel,
		private readonly universityService: UniversitiesService
	) { };

	async create(createStudentDto: CreateStudentDto): Promise<ISuccesRes> {
		const existsEmail = await this.studentModel.findOne({
			where: { email: createStudentDto.email }
		});
		if (existsEmail) {
			throw new HttpException('Email address already exists', 409);
		}
		await this.universityService.findOne(createStudentDto.university_id);
		const student = await this.studentModel.create(createStudentDto);
		return getSuccessRes(student, 201);
	}

	async findAll(): Promise<ISuccesRes> {
		const students = await this.studentModel.findAll({ include: { all: true, nested: true } });
		return getSuccessRes(students);
	}

	async findOne(id: number): Promise<ISuccesRes> {
		const student = await this.studentModel.findByPk(id, { include: { all: true, nested: true } });
		if (!student) {
			throw new HttpException('Student not found', 404);
		}
		return getSuccessRes(student);
	}

	async update(id: number, updateStudentDto: UpdateStudentDto): Promise<ISuccesRes> {
		if (updateStudentDto.university_id) {
			await this.universityService.findOne(updateStudentDto.university_id);
		}
		const student = await this.studentModel.update(updateStudentDto, { where: { id }, returning: true });
		if (student[0] === 0) {
			throw new HttpException('Student not Found', 404);
		}
		return getSuccessRes(student[1][0]);
	}

	async remove(id: number): Promise<ISuccesRes> {
		const deletedStudent = await this.studentModel.destroy({ where: { id } });
		if (!deletedStudent) {
			throw new HttpException('Student not found', 404);
		}
		return getSuccessRes({});
	}
}
