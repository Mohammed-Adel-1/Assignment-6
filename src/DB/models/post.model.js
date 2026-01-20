import { Sequelize, DataTypes, ENUM } from "sequelize";
import { sequelize } from "../connectionDB.js";




export const postModel = sequelize.define("post", {
    title:DataTypes.STRING,
    content:DataTypes.TEXT,
    userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    }
})