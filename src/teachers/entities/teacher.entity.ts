import { BelongsTo, Column, DataType, ForeignKey, HasMany, Model, Table } from "sequelize-typescript";
import { UniversityModel } from "src/universities/entities/university.entity";
import { StudentModel } from "src/students/entities/student.entity";

interface ITeacher {
	id?: number;
	full_name: string;
	email: string;
	university_id: number;
}

@Table({ tableName: 'teachers' })

export class TeacherModel extends Model<ITeacher> {
	@Column({
		type: DataType.STRING,
		allowNull: false
	})
	full_name: string;

	@Column({
		type: DataType.STRING,
		allowNull: false,
		unique: true
	})
	email: string;

	@HasMany(() => StudentModel)
	students: StudentModel[];

	@ForeignKey(() => UniversityModel)
	@Column({
		type: DataType.INTEGER,
		allowNull: false
	})
	university_id: number;

	@BelongsTo(() => UniversityModel)
	university: UniversityModel;
}
