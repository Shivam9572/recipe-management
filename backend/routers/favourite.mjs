import express from "express";
import { getFavouritesByCollection,deleteFavourite,createFavourite,getUserCollections} from "../controllers/favourite.mjs";
import authentication from "../middleware/authentication.mjs";

const router=express.Router();

router.post("/:collectionId",authentication,createFavourite);
router.get("/:collectionId",authentication,getFavouritesByCollection);
router.get("/",authentication,getUserCollections);
router.delete("/:id",authentication,deleteFavourite);
export default router;