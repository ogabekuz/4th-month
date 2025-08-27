import { Module } from '@nestjs/common';
import { UniversitiesService } from './universities.service';
import { UniversitiesController } from './universities.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { UniversityModel } from './entities/university.entity';

@Module({
	imports: [SequelizeModule.forFeature([UniversityModel])],
	controllers: [UniversitiesController],
	providers: [UniversitiesService],
	exports: [UniversitiesService]
})
export class UniversitiesModule { };
