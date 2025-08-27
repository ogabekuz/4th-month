import { Column, DataType, HasMany, Model, Table } from "sequelize-typescript"; 
import { StudentModel } from "src/students/entities/student.entity";

interface IUniversity {
    id?: number;
    name: string;
    No: number;
    address?: string;
}

@Table({ tableName: 'universities' })
export class UniversityModel extends Model<IUniversity> {
    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    name: string;

    @Column({
        type: DataType.INTEGER,
        allowNull: false
    })
    No: number;

    @Column({
        type: DataType.STRING
    })
    address: string;

    @HasMany(() => StudentModel, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    students: StudentModel[]
}
