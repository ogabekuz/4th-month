import { HttpException, Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { InjectModel } from '@nestjs/sequelize';
import { UniversityModel } from 'src/universities/entities/university.entity';
import { StudentModel } from 'src/students/entities/student.entity';
import { ISuccesRes } from 'src/interfaces/succes-Res';
import { getSuccessRes } from 'src/utils/get-successRes';
import { TeacherModel } from './entities/teacher.entity';
import { UniversitiesService } from 'src/universities/universities.service';

@Injectable()
export class TeachersService {
	constructor(
		@InjectModel(TeacherModel) private readonly teacherModel: typeof TeacherModel,
		private readonly universitiesService: UniversitiesService
	) { };

	async create(createTeacherDto: CreateTeacherDto): Promise<ISuccesRes> {
		const existsEmail = await this.teacherModel.findOne({
			where: { email: createTeacherDto.email }
		});
		if (existsEmail) {
			throw new HttpException('Email address is already exists', 409);
		}
		const newTeacher = await this.teacherModel.create(createTeacherDto);
		return getSuccessRes(newTeacher, 201);
	}

	async findAll(): Promise<ISuccesRes> {
		const teachers = await this.teacherModel.findAll({
			include: { all: true, nested: true },
			order: [['id', 'ASC']],
		});
		return getSuccessRes(teachers);
	}

	async findOne(id: number): Promise<ISuccesRes> {
		const teacher = await this.teacherModel.findByPk(id, { include: { all: true, nested: true } });
		if (!teacher) {
			throw new NotFoundException('Teacher not found');
		}
		return getSuccessRes(teacher);
	}

	async update(id: number, updateTeacherDto: UpdateTeacherDto): Promise<ISuccesRes> {
		if (updateTeacherDto.email) {
			const existsEmail = await this.teacherModel.findOne({
				where: { email: updateTeacherDto.email },
			});
			if (existsEmail && existsEmail?.id != id) {
				throw new ConflictException('Email address already exists');
			}
		}
		const updatedTeacher = await this.teacherModel.update(updateTeacherDto, {
			where: { id }, returning: true
		});

		if (updatedTeacher[0] === 0) {
			throw new NotFoundException('Teacher not found');
		}
		return getSuccessRes(updatedTeacher);
	}

	async remove(id: number): Promise<ISuccesRes> {
		const deleted = await this.teacherModel.destroy({ where: { id } });
		if (!deleted) {
			throw new NotFoundException('Teacher not found')
		}
		return getSuccessRes({});
	}
}
