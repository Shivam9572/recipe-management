import express from "express";
import {login,register,me} from "../controllers/auth.mjs";
import authentication from "../middleware/authentication.mjs";
const router=express.Router();

router.post("/login",login);
router.post("/register",register);
router.get("/me",authentication,me);

export default router;