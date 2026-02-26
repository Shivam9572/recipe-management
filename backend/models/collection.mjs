import sequelize from "../utils/DB.mjs";
import { DataTypes } from "sequelize";
 export default sequelize.define("collection",{
    id:{
        type:DataTypes.UUID,
        primaryKey:true,
        allowNull:true,
        defaultValue:DataTypes.UUIDV4
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    }
 },{
    indexes:[{
        unique:true,
        fields:["userId","name"]
    }]
 });