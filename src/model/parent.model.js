import sequelize from "../db/index.js";
import { DataTypes } from "sequelize";

const Parent = sequelize.define('Parent', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
});

export default Parent;