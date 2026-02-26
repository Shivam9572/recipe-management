import express from "express";
import { getProfile,updateProfile,getRecipeByUser} from "../controllers/user.mjs";
import authentication from "../middleware/authentication.mjs";
import upload from '../middleware/multer.mjs';

const router=express.Router();

router.get("/profile",authentication,getProfile);
router.put("/profile",upload,authentication,updateProfile);
router.get("/profile/recipe",authentication,getRecipeByUser);

export default router;