import express from "express";
import { createCollection,deleteCollection } from "../controllers/collection.mjs";
import authentication from "../middleware/authentication.mjs";
const router=express.Router();

router.post("/",authentication,createCollection);
router.delete("/:id",authentication,deleteCollection);

export default router;
