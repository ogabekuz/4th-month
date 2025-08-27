import { Model, Table, BelongsTo, Column, DataType, ForeignKey } from "sequelize-typescript";
import { ParentModel } from "src/parents/entities/parent.entity";
import { TeacherModel } from "src/teachers/entities/teacher.entity";
import { UniversityModel } from "src/universities/entities/university.entity";

interface IStudent {
	id?: number;
	full_name: string;
	age: number;
	email: string;
	university_id: number;
	teacher_id?: number;
	parent_id?: number;
}

@Table({ tableName: 'students' })
export class StudentModel extends Model<IStudent> {
	@Column({
		type: DataType.STRING,
		allowNull: false
	})
	full_name: string;

	@Column({
		type: DataType.INTEGER,
		allowNull: false
	})
	age: number;

	@Column({
		type: DataType.STRING,
		allowNull: false
	})
	email: string;

	@ForeignKey(() => UniversityModel)
	@Column({
		type: DataType.INTEGER,
		allowNull: false
	})
	university_id: number;

	@ForeignKey(() => TeacherModel)
	@Column({
		type: DataType.INTEGER,
		allowNull: true
	})
	teacher_id: number;

	@ForeignKey(() => ParentModel)
	@Column({
		type: DataType.INTEGER,
		allowNull: true
	})
	parent_id: number;

	@BelongsTo(() => UniversityModel)
	universities: UniversityModel;
}
