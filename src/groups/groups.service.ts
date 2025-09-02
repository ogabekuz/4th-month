import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Group } from './schemas/group.schema';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';
import { getSuccessRes } from 'src/utils/getSuccesResponse';
import { ISuccessResponse } from 'src/interfaces/succes-response';

@Injectable()
export class GroupsService {
  constructor(@InjectModel(Group.name) private groupModel: Model<Group>) {}

  async create(dto: CreateGroupDto): Promise<ISuccessResponse> {
    const group = await this.groupModel.create(dto);
    return getSuccessRes(group, 201);
  }

  async findAll(): Promise<ISuccessResponse> {
    const groups = await this.groupModel.find().populate('gradeId');
    return getSuccessRes(groups);
  }

  async findOne(id: string): Promise<ISuccessResponse> {
    const group = await this.groupModel.findById(id).populate('gradeId');
    if (!group) throw new NotFoundException('Group not found');
    return getSuccessRes(group);
  }

  async update(id: string, dto: UpdateGroupDto): Promise<ISuccessResponse> {
    const updated = await this.groupModel.findByIdAndUpdate(id, dto, {
      new: true,
    });
    if (!updated) throw new NotFoundException('Group not found');
    return getSuccessRes(updated);
  }

  async remove(id: string): Promise<ISuccessResponse> {
    const deleted = await this.groupModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('Group not found');
    return getSuccessRes({});
  }
}
