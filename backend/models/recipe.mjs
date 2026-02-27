import sequelize from "../utils/DB.mjs";
import { DataTypes } from "sequelize";

export default sequelize.define("recipe",{
    id:{type:DataTypes.UUID,
        allowNull:false,
        primaryKey:true,
        defaultValue:DataTypes.UUIDV4
    },
    title:{
        type:DataTypes.STRING,
        allowNull:false
    },
    description:{
        type:DataTypes.TEXT
    },
    ingredients:{
        type:DataTypes.JSONB,
        allowNull:false
    },
    instructions:{
        type:DataTypes.JSONB,
        allowNull:false
    },
    cookingTime:{
        type:DataTypes.INTEGER,
    },
    servings:{
        type:DataTypes.INTEGER
    },
    category:{
        type:DataTypes.ENUM("veg","non-veg","vegan","gluten-free")
    },
    difficulty:{
        type:DataTypes.ENUM("easy","medium","hard")
    },
    image:{
        type:DataTypes.STRING,
    },
    key:{
        type:DataTypes.STRING
    },
    averagerating:{
        type:DataTypes.FLOAT,
        defaultValue:0
    }


});
