import Parent from "./parent.model.js";
import Student from "./student.model.js";
import Teacher from "./teacher.model.js";
import User from "./user.model.js";

Teacher.hasMany(Student, { foreignKey: 'teacherId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
Student.belongsTo(Teacher, { foreignKey: 'teacherId' });

Student.hasMany(Parent, { foreignKey: 'studentId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
Parent.belongsTo(Student, { foreignKey: 'studentId' });

export { Parent, Student, Teacher, User };