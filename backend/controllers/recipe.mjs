
import Recipe from "../models/recipe.mjs";
import {Op, where} from "sequelize";
import User from "../models/user.mjs";
import s3 from "../utils/aws.mjs";
import { PutObjectCommand,DeleteObjectCommand  } from "@aws-sdk/client-s3";

export const createRecipe = async (req, res, next) => {
    try {

        let file = req.file;
      
        if (!req.id) {
            res.status(401).json({ message: "unnauthorization" });
            return;
        }
        


        let { title, description, ingredients, instructions, cookingTime, servings, category, difficulty } = req.body;
        if (!title || !description || !ingredients || !instructions || !cookingTime || !servings || !category || !difficulty || !file) {
            throw new Error("details must be required");
        }
        let fileName ='recipe/'+Date.now() + "-" + req.file.originalname;

        const command = new PutObjectCommand({
            Bucket: "recipe-share-9572",
            Key: fileName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype,
        });
        await s3.send(command);
        // ✅ Parse JSON strings
        ingredients = JSON.parse(ingredients);
        instructions = JSON.parse(instructions);
        const imageUrl = `https://recipe-share-9572.s3.ap-south-1.amazonaws.com/${fileName}`;
        let recipe = await Recipe.create({ title, description, ingredients, instructions, cookingTime, servings, difficulty, category, image: imageUrl, userId: req.id,key:fileName });

        res.status(200).json({ success: true, message: recipe });
    } catch (error) {
        console.log(error);
        res.status(201).json({ success: false, message: error.message });
    }
}
export const updateRecipe = async (req, res) => {
    try {
        let { id}=req.body;
        
        if (!req.id) {
            res.status(401).json({ message: "unnauthorization" });
            return;
        }
        let recipe = await Recipe.findOne({ where: { [Op.and]:[{id},{userId:req.id}] } });
         if(!recipe){
            res.status(401).json({ messgage: "recipe not found" });
            return;
         }
         if(req.file){
            let fileName = 'recipe/'+Date.now() + "-" + req.file.originalname;
            const command = new PutObjectCommand({
            Bucket: "recipe-share-9572",
            Key: fileName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype,
            });
            
            await s3.send(command);
            const  deleteCommand = new DeleteObjectCommand ({
            Bucket: "recipe-share-9572",
            Key: (recipe.toJSON()).key
            });
            await s3.send(deleteCommand);
             const imageUrl = `https://recipe-share-9572.s3.ap-south-1.amazonaws.com/${fileName}`;
             await Recipe.update({...req.body,image:imageUrl,key:fileName},{where:{id}});
             res.status(200).json({message:"successfull"});
             return;


         }
       await Recipe.update(req.body, { where: { id } });
        res.status(200).json({ messgae: "successfull" });
    } catch (error) {
        console.log(error);
        res.status(200).json({ messgae: "unsuccessfull" });
    }
}

export const deleteRecipe = async (req, res) => {
    try {
        let id = req.params.id;
        if (!req.id) {
            res.status(401).json({ message: "unnauthorization" });
            return;
        }
        let recipe = await Recipe.findOne({ where: { [Op.and]:[{id},{userId:req.id}] } });

        if (recipe) {
            const  deleteCommand = new DeleteObjectCommand ({
            Bucket: "recipe-share-9572",
            Key: (recipe.toJSON()).key
            });
            await s3.send(deleteCommand);
            await Recipe.destroy({ where: { id: id } });
           
            res.status(200).json({ messgage: "delete successfull" });
        } else {
            res.status(401).json({ messgage: "recipe not found" });
        }



    } catch (error) {
        console.log(error);
        res.status(500).json({ message: false, message: "something went wrong" });
    }
}

export const getRecipe = async (req, res) => {
    try {

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const offset = (page - 1) * limit;

        const { search, veg, nonVeg, easy, hard } = req.query;

        let whereCondition = {};

        // 🔍 SEARCH (title + description)
        if (search) {
            whereCondition[Op.or] = [
                { title: { [Op.iLike]: `%${search}%` } },
                { description: { [Op.iLike]: `%${search}%` } }
            ];
        }

        // 🥗 CATEGORY FILTER
        let categoryFilter = [];
        if (veg === "true") categoryFilter.push("veg");
        if (nonVeg === "true") categoryFilter.push("non-veg");

        if (categoryFilter.length > 0) {
            whereCondition.category = {
                [Op.in]: categoryFilter
            };
        }

        // ⭐ DIFFICULTY FILTER
        let difficultyFilter = [];
        if (easy === "true") difficultyFilter.push("easy");
        if (hard === "true") difficultyFilter.push("hard");

        if (difficultyFilter.length > 0) {
            whereCondition.difficulty = {
                [Op.in]: difficultyFilter
            };
        }

        // 🔥 Final Query
        let recipes = await Recipe.findAll({
            where: whereCondition,
            include: [{
                model: User,
                attributes: { exclude: ["password"] }
            }],
            limit,
            offset,
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            success: true,
            message: recipes
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "something went wrong" });
    }
}


export const getRecipeById = async (req, res) => {
    try {
        let id = req.params.id;

        let recipe = await Recipe.findOne({ where: { id }, include: [{ model: User, attributes: { exclude: "password" } }] });


        if (!recipe) {
            throw new Error("recipe not found");
        }

        res.status(200).json({ success: true, message: recipe });

    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: true, message: "something went wrong" });
    }
}