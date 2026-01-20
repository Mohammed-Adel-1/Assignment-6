import { Sequelize, DataTypes, ENUM } from "sequelize";
import { sequelize } from "../connectionDB.js";




export const commentModel = sequelize.define("comment", {
    content: DataTypes.TEXT,
    postId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    },
    userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    }
})