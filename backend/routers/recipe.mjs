import express from "express";
import { createRecipe,getRecipe,deleteRecipe,updateRecipe,getRecipeById } from "../controllers/recipe.mjs";
import { updateRating } from "../controllers/rating.mjs";
import { createReview,getReviews ,reviewDelete} from "../controllers/review.mjs";
import authentication from "../middleware/authentication.mjs";
import upload from "../middleware/multer.mjs";


const router=express.Router();
router.get("/",getRecipe);

router.get("/:id",authentication,getRecipeById);
router.post("/",authentication,upload,createRecipe);
router.put("/:id",upload,authentication,updateRecipe);
router.delete("/:id",authentication,deleteRecipe);
router.put("/:id/rating",authentication,updateRating);
router.post("/:id/review",authentication,createReview);
router.get("/:id/review",authentication,getReviews);
router.delete("/:id/review",reviewDelete);

export default router;