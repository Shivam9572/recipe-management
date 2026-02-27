import { DataTypes } from "sequelize";
import sequelize from "../utils/DB.mjs";

export default sequelize.define("user", {
    id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    ProfileImage: {
        type: DataTypes.STRING,
        
    },
    bio: {
        type: DataTypes.TEXT
    },
    role: {
        type: DataTypes.ENUM("admin", "user"),
        defaultValue: "user"
    },
    isBanned: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    followersCount: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },
    followingCount: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },
    key:{
        type:DataTypes.STRING
    }
});