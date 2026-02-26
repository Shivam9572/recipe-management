import { json, Op, where } from "sequelize";
import Favourite from "../models/favourite.mjs";
import CollectionRecipe from "../models/collectionrecipe.mjs";
import Collection from "../models/collection.mjs";
import sequelize from "../utils/DB.mjs";
import User from "../models/user.mjs";
import Recipe from "../models/recipe.mjs";


export const getUserCollections = async (req, res) => {
    try {

        // authentication middleware se aa raha hai

      const collections = await Collection.findAll({
            where: { userId:req.id },
            include: [
                { model: Favourite, include: [{ model: Recipe,include:[{model:User,attributes:{exclude:["password"]}}] }] }
            ]
        });

       
        res.status(200).json({ collections });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong" });
    }
};
export const getFavouritesByCollection = async (req, res) => {
    try {
        const collectionId = req.params.collectionId || req.query.collectionId || (req.body && req.body.collectionId);
        if (!collectionId) return res.status(400).json({ success: false, message: 'collectionId required' });

        const rows = await CollectionRecipe.findAll({
            where: { collectionId },
            include: [
                { model: Favourite, include: [{ model: Recipe }] }
            ]
        ,raw:true});
       console.log(rows);
        const favourites = rows.map(r => r.Favourite || r.favourite).filter(Boolean);
        res.status(200).json({ success: true, data: favourites });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};
export const createFavourite = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        let {collectionId}=req.params;
        let { recipeId } = req.body;
        
        let favourite = await Favourite.findOne({ where: { [Op.and]: [{ userId: req.id }, { recipeId }] } });
        if (favourite) {
            throw new Error("already favourite");
        }
        let collection = await Collection.findOne({ where: { id: collectionId } });
        if (!collection) {
            res.status(401).json({ message: "collection does not exti" });
            return;
        }
        favourite = await Favourite.create({ userId: req.id, recipeId,collectionId }, { transaction: t, raw: true });

        if (favourite) {
            await CollectionRecipe.create({ collectionId, favouriteId: favourite.id }, { transaction: t });
            res.status(200).json({ success: true, message: favourite });
            await t.commit();
        } else {
            throw new Error("something went wrong");

        }

    } catch (error) {
        console.log(error);
        await t.rollback();
        res.status(401).json({ success: true, message: error.message });
    }
};

export const deleteFavourite = async (req, res) => {
    try {
        
        if(!req.id){
            res.status(201).json({message:"unauthorization"});
            return;
        }
        const { id } = req.params || req.body || req.query;
        const favourite=await Favourite.findOne({where:{[Op.and]:[{id},{userId:req.id}]}});
        if(!favourite){
            res.status(201).json({message:"recipe not found"});
            return;
        }
        await Favourite.destroy({where:{[Op.and]:[{id},{userId:req.id}]}});
        res.status(200).json({ success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};
