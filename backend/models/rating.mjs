import sequelize from "../utils/DB.mjs";
import { DataTypes, INTEGER, UUIDV4 } from "sequelize";

export default sequelize.define("rating",{
    id:{
        type:DataTypes.UUID,
        primaryKey:true,
        allowNull:false,
        defaultValue:UUIDV4
    },
    rating:{
        type:DataTypes.INTEGER,
        allowNull:false,
        validate:{
            min:1,
            max:5
        }
    }
},{
    indexes:[{
        unique:true,
        fields:["userId","recipeId"]
    }]
});