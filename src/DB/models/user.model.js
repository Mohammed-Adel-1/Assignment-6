import { Sequelize, DataTypes, ENUM } from "sequelize";
import { sequelize } from "../connectionDB.js";




export const userModel = sequelize.define("user", {
    name:{
        type: DataTypes.STRING,
        checkNameLength(value) {
            if(value.lenght <= 2){
                throw new Error("Name length must be greater than 2");
            }
        }
    },
    email:{
        type:DataTypes.STRING,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    password:{
        type: DataTypes.STRING,
        checkPasswordLength(value) {
            if(value.length <= 6){
                throw new Error("password length must be greater than 6");
            }
        }
    },
    role: {
        type: DataTypes.ENUM("user", "admin"),
        allowNull: false
    }
}, {
    paranoid: true
})