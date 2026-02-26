import { createFollow ,unfollow,getFollowers,getFollowing} from "../controllers/follow.mjs";
import express from "express";
import authentication from "../middleware/authentication.mjs";
const router=express.Router();

router.post("/",authentication,createFollow);
router.delete("/",authentication,unfollow);
router.get("/followers",authentication,getFollowers);
router.get("/following",authentication,getFollowing);
export default router;