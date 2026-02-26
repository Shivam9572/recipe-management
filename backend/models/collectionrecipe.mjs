import sequelize from "../utils/DB.mjs";
import { DataTypes } from "sequelize";

export default sequelize.define("collectionRecipe",{
    id:{
        type:DataTypes.UUID,
        primaryKey:true,
        allowNull:false,
        defaultValue:DataTypes.UUIDV4
    },
    

});