import sequelize from "../utils/DB.mjs";
import { DataTypes } from "sequelize";

export default sequelize.define("favourite", {
    id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4,

    },
    collectionId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: "collections",
            key: "id"
        },
        onDelete: "CASCADE"
    }

}, {
    indexes: [{
        unique: true,
        fields: ["userId", "recipeId"]
    }]
});