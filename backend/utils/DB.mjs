import {Sequelize} from "sequelize";

const sequelize=new Sequelize(
    process.env.DB_NAME || "recipe_management",
    process.env.DB_USER || "postgres",
    process.env.DB_PASSWORD || "12345",
    {
        host: process.env.DB_HOST || "localhost",
        port: process.env.DB_PORT || 5432,
        dialect: "postgres",
        logging: false
    }
);

export default sequelize;