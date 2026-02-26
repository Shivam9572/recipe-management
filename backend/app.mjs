import dotenv from 'dotenv';
dotenv.config();
import express from "express";
import sequelize from './utils/DB.mjs';
import  model  from './models/association.mjs';
import authRouter from "./routers/auth.mjs";
import userRouter from "./routers/user.mjs";
import recipeRouter from './routers/recipe.mjs';
import favouriteRouter from "./routers/favourite.mjs";
import collectionRouter from "./routers/collection.mjs";
import followRouter from "./routers/follow.mjs";
import cors from "cors";



const app=express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use("/api/auth/",authRouter);
app.use("/api/user/",userRouter);
app.use("/api/recipe/",recipeRouter);
app.use("/api/favourite/",favouriteRouter);
app.use("/api/collection/",collectionRouter);
app.use("/api/follow/",followRouter);



app.use((req,res)=>{
   res.status(404).send("page not found");
})
app.listen((process.env.PORT || 5000),async()=>{
    console.log("server is listean on 5000");
    try {
        sequelize.sync({alter:true});
        await sequelize.authenticate();
        console.log("database conntected");
        
    } catch (error) {
        console.log(error.message);
    }
})