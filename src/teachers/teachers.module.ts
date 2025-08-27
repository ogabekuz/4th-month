import { Module } from '@nestjs/common';
import { TeachersService } from './teachers.service';
import { TeachersController } from './teachers.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { TeacherModel } from './entities/teacher.entity';
import { UniversitiesModule } from 'src/universities/universities.module';

@Module({
	imports: [SequelizeModule.forFeature([TeacherModel]), UniversitiesModule],
	controllers: [TeachersController],
	providers: [TeachersService],
	exports: [TeachersService]
})
export class TeachersModule { };
