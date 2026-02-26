import rating from "../models/rating.mjs";
import Rating from "../models/rating.mjs";
import Recipe from "../models/recipe.mjs";
import sequelize from "../utils/DB.mjs";
import {  Op ,fn,col} from "sequelize";

export const updateRating = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        let rating = req.body.ratingValue;
        let { recipeId } = req.body;

        if (!recipeId) {
            throw new Error("Recipe ID is required");
        }
        if ((rating > 5 || rating < 1) && rating) {
            throw new Error("Rating must be between 1 and 5");
        }
        let user = await Rating.findOne({ where: { [Op.and]: [{ userId: req.id, recipeId }] } });
        if (user) {
            throw new Error("user already rating");
        }
         await Rating.create({ rating, recipeId, userId: req.id });
        let result = await Rating.findOne({
            where: { recipeId },
            attributes: [
                [fn("AVG", col("rating")), "averageRating"]
            ],
            raw: true
        });
        let averagerating=0;
        if(!result.averageRating){
            averagerating=rating
        }else{
            averagerating=result.averageRating;
        }
        averagerating=Number(averagerating).toFixed(2);
       
        await Recipe.update({ averagerating}, { where: { id: recipeId } });
        res.status(201).json({ success: true, message: "Rating created successfully" });
        await t.commit();
    } catch (error) {
        console.log(error);
        await t.rollback();
        res.status(500).json({ success: false, message: error.message });
    }
}
