import { Module } from '@nestjs/common';
import { ParentsService } from './parents.service';
import { ParentsController } from './parents.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { ParentModel } from './entities/parent.entity';

@Module({
	imports: [SequelizeModule.forFeature([ParentModel])],
	controllers: [ParentsController],
	providers: [ParentsService],
	exports: [ParentsService],
})
export class ParentsModule { };
