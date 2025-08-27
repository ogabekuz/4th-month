import { HttpException, Injectable } from '@nestjs/common';
import { CreateUniversityDto } from './dto/create-university.dto';
import { UpdateUniversityDto } from './dto/update-university.dto';
import { InjectModel } from '@nestjs/sequelize';
import { UniversityModel } from './entities/university.entity';
import { getSuccessRes } from 'src/utils/get-successRes';
import { ISuccesRes } from 'src/interfaces/succes-Res';

@Injectable()
export class UniversitiesService {
	constructor(
		@InjectModel(UniversityModel) private readonly universityModel: typeof UniversityModel,
	) { };

	async create(createUniversityDto: CreateUniversityDto): Promise<ISuccesRes> {
		const existsUniverNum = await this.universityModel.findOne({
			where: { No: createUniversityDto.No }
		});
		if (existsUniverNum) {
			throw new HttpException('University number already exists', 409);
		}
		const newUniver = await this.universityModel.create(createUniversityDto);
		return getSuccessRes(newUniver, 201);
	}

	async findAll(): Promise<ISuccesRes> {
		const universities = await this.universityModel.findAll({
			include: {
				all: true,
				nested: true
			}
		});
		return getSuccessRes(universities);
	}

	async findOne(id: number): Promise<ISuccesRes> {
		const univer = await this.universityModel.findByPk(id, {
			include: {
				all: true,
				nested: true
			}
		});
		if (!univer) {
			throw new HttpException('University not found', 404);
		}
		return getSuccessRes(univer);
	}

	async update(id: number, updateUniversityDto: UpdateUniversityDto): Promise<ISuccesRes> {
		if (updateUniversityDto.No) {
			const existsUniverNum = await this.universityModel.findOne({
				where: { No: updateUniversityDto.No }
			});
			if (existsUniverNum && existsUniverNum?.id != id) {
				throw new HttpException('University number already exists', 409);
			}
		}
		const univer = await this.universityModel.update(updateUniversityDto, {
			where: { id },
			returning: true
		});
		if (univer[0] === 0) {
			throw new HttpException('University not found', 404);
		}
		return getSuccessRes(univer[1][0]);
	}

	async remove(id: number): Promise<ISuccesRes> {
		const univer = await this.universityModel.destroy({ where: { id } });
		if (!univer) {
			throw new HttpException("University not found", 404);
		}
		return getSuccessRes({});
	}
}
