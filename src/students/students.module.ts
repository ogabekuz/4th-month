import { Module } from '@nestjs/common';
import { StudentsService } from './students.service';
import { StudentsController } from './students.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { StudentModel } from './entities/student.entity';
import { UniversitiesModule } from 'src/universities/universities.module';

@Module({
	imports: [SequelizeModule.forFeature([StudentModel]), UniversitiesModule],
	controllers: [StudentsController],
	providers: [StudentsService],
})
export class StudentsModule { };
