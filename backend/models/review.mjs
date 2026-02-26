import { DataTypes } from "sequelize";
import sequelize from "../utils/DB.mjs";

export default sequelize.define("review",{
    id:{
        type:DataTypes.UUID,
        allowNull:false,
        primaryKey:true,
        defaultValue:DataTypes.UUIDV4
    },
    comment:{
        type:DataTypes.TEXT,
        allowNull:false
    }
});