import { Module } from '@nestjs/common';
import { CountriesModule } from './countries/countries.module';
import { UniversitiesModule } from './universities/universities.module';
import { StudentsModule } from './students/students.module';
import { GroupsModule } from './groups/groups.module';
import { GradesModule } from './grades/grades.module';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
    }),
    MongooseModule.forRoot(String(process.env.MONGO_URI)),
    CountriesModule,
    UniversitiesModule,
    StudentsModule,
    GroupsModule,
    GradesModule,
  ],
})
export class AppModule {}
