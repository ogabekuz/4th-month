import { Column, DataType, HasMany, Model, Table } from "sequelize-typescript";
import { StudentModel } from "src/students/entities/student.entity";

interface IParent {
	id?: number;
	full_name: string;
	email?: string;
}

@Table({ tableName: 'parents' })
export class ParentModel extends Model<IParent> {
	@Column({
		type: DataType.STRING,
		allowNull: false
	})
	full_name: string;

	@Column({
		type: DataType.STRING,
		allowNull: true,
		unique: true
	})
	email?: string;

	@HasMany(() => StudentModel)
	students: StudentModel[];
}
