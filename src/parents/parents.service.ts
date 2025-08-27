import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateParentDto } from './dto/create-parent.dto';
import { UpdateParentDto } from './dto/update-parent.dto';
import { InjectModel } from '@nestjs/sequelize';
import { ParentModel } from './entities/parent.entity';
import { ISuccesRes } from 'src/interfaces/succes-Res';
import { getSuccessRes } from 'src/utils/get-successRes';

@Injectable()
export class ParentsService {
	constructor(
		@InjectModel(ParentModel) private readonly parentModel: typeof ParentModel,
	) { };

	async create(createParentDto: CreateParentDto): Promise<ISuccesRes> {
		const existsEmail = await this.parentModel.findOne({
			where: { email: createParentDto.email }
		});
		if (existsEmail) {
			throw new ConflictException('Email address already exists');
		}
		const newParent = await this.parentModel.create(createParentDto);
		return getSuccessRes(newParent, 201);
	}

	async findAll(): Promise<ISuccesRes> {
		const parents = await this.parentModel.findAll({
			include: { all: true, nested: true },
			order: [['id', 'ASC']],
		});
		return getSuccessRes(parents);
	}

	async findOne(id: number): Promise<ISuccesRes> {
		const parent = await this.parentModel.findByPk(id, { include: { all: true, nested: true } });
		if (!parent) {
			throw new NotFoundException('Parent not found');
		}
		return getSuccessRes(parent);
	}

	async update(id: number, updateParentDto: UpdateParentDto): Promise<ISuccesRes> {
		if (updateParentDto.email) {
			const existsEmail = await this.parentModel.findOne({
				where: { email: updateParentDto.email }
			});
			if (existsEmail && existsEmail?.id != id) {
				throw new ConflictException('Email addess already exists');
			}
		}
		const updatedParent = await this.parentModel.update(updateParentDto, {
			where: { id },
			returning: true,
		});
		if (updatedParent[0] === 0) {
			throw new NotFoundException('Parnt not found');
		}
		return getSuccessRes(updatedParent);
	}

	async remove(id: number): Promise<ISuccesRes> {
		const deletedParent = await this.parentModel.destroy({ where: { id } });
		if (!deletedParent) {
			throw new NotFoundException('Parent not found');
		}
		return getSuccessRes({});
	}
}
	