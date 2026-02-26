
import Review from "../models/review.mjs";
import User from "../models/user.mjs";
import Rating from "../models/rating.mjs";
import Recipe from "../models/recipe.mjs";
import sequelize from "../utils/DB.mjs";
import {Op,fn,col} from "sequelize"

export const createReview = async (req, res) => {
    const t = await sequelize.transaction()
    try {
        let { comment, rating } = req.body;
        let recipeId=req.params.id;
        

         if(!req.id){
            
            res.status(401).json({success:false,message:"unauthorization"});
            return;
         }
         
        if (!comment || !recipeId || !rating) {
            throw new Error("review must be required");
        }
        if ((rating > 5 || rating < 1) && rating) {
            throw new Error("Rating must be between 1 and 5");
        }
        let user = await Rating.findOne({ where: { [Op.and]: [{ userId: req.id, recipeId }] } });
        if (user) {
            res.status(201).json({message:"user alredy reviewed"});
            return;
        }
        await Rating.create({ rating, recipeId, userId: req.id }, { transaction: t });
        let result = await Rating.findOne({
            where: { recipeId },
            attributes: [
                [fn("AVG", col("rating")), "averageRating"]
            ],
            raw: true
        });
        let averagerating = 0;
        if (!result.averageRating) {
            averagerating = rating
        } else {
            averagerating = result.averageRating;
        }
        averagerating = Number(averagerating).toFixed(2);

        await Recipe.update({ averagerating }, { where: { id: recipeId } },{transaction:t});
        await Review.create({ comment, recipeId, userId: req.id },{transaction:t});
       await t.commit();
        res.status(200).json({ success: true, message: "comment created successfully" });

    } catch (error) {
        console.log(error);
        await t.rollback();
        res.status(500).json({ success: false, message: error.message });
    }
}

export const getReviews = async (req, res) => {
    try {

        let { offset } = req.query;
        let recipeId = req.params.id;
      
        async function userReview(){
          try {
             let review=await Review.findAll({where:{[Op.and]:[{userId:req.id},{recipeId}]},raw:true,include: [{ model: User, attributes: { exclude: ["password", "id"] } }]});
             
           return review.length>0 ?review: false;
          } catch (error) {
            console.log(error.message);
          }
        }
        let review=req.id?await userReview():false;
        
      
       let reviews = review?await Review.findAll({
            where: { recipeId,userId:{[Op.ne]:req.id}}, order: [["createdAt", "DESC"]], limit: 10, offset: offset ? offset : 0, raw: true,
            include: [{ model: User, attributes: { exclude: ["password", "id"] } }]
        }):await Review.findAll({
            where: { recipeId}, order: [["createdAt", "DESC"]], limit: 10, offset: offset ? offset : 0, raw: true,
            include: [{ model: User, attributes: { exclude: ["password", "id"] } }]
        });
       
         
        if(review){
            reviews=[...review,...reviews];
        }
        
        res.status(200).json({ success: true, message: reviews,reviwed:review?true:false });


    } catch (error) {
        console.log(error);

        res.status(500).json({ success: false, message: error.message });
    }
}

export const reviewDelete=async(req,res)=>{
    try {
        let recipeId=req.params.id;
        await Review.destroy({where:{recipeId}});
        res.status(200).send({success:true})

    } catch (error) {
       console.log(error);
       res.status(429).send({success:false})
    }
}