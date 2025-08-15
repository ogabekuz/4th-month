import sequelize from "../db/index.js";
import { DataTypes } from "sequelize";

const Teacher = sequelize.define('Teacher', {
    rating: {
        type: DataTypes.ENUM('0', '1', '2', '3', '4', '5'),
        defaultValue: '0'
    },
    full_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
});

export default Teacher;