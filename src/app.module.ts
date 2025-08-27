import { Module } from '@nestjs/common';
import { UniversitiesModule } from './universities/universities.module';
import { StudentsModule } from './students/students.module';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { UniversityModel } from './universities/entities/university.entity';
import { StudentModel } from './students/entities/student.entity';
import { TeachersModule } from './teachers/teachers.module';
import { ParentsModule } from './parents/parents.module';

@Module({
	imports: [
		ConfigModule.forRoot({
			envFilePath: '.env',
			isGlobal: true,
		}),
		SequelizeModule.forRoot({
			dialect: 'postgres',
			host: String(process.env.DB_HOST),
			port: Number(process.env.DB_PORT),
			username: String(process.env.DB_USER),
			password: String(process.env.DB_PASS),
			database: String(process.env.DB_NAME),
			logging: false,
			synchronize: true,
			autoLoadModels: true,
			models: [UniversityModel, StudentModel],
		}),
		UniversitiesModule,
		StudentsModule,
		TeachersModule,
		ParentsModule
	],
})
export class AppModule { };
