import { where } from "sequelize";
import User from "../models/user.mjs";
import Recipe from "../models/recipe.mjs";
import Follow from "../models/follow.mjs";
import s3 from "../utils/aws.mjs";
import { PutObjectCommand,DeleteObjectCommand } from "@aws-sdk/client-s3";


export const getProfile = async (req, res) => {
    try {


        let profile = await User.findOne({
            where: { id: req.headers.userid },
            attributes: { exclude: ["password"] }
        });

        if (!profile) {
            throw new Error("User does not exist");
        }


        profile = profile.toJSON();
        

        // ✅ Following Count
        
        

        // Owner check
        let owner = req.id ? req.id === req.headers.userid : false;

        // Following check (sirf agar owner nahi hai)
        let following = false;

        if (!owner && req.id) {
            const followRecord = await Follow.findOne({
                where: {
                    followerId: req.id,
                    followingId: req.headers.userid
                }
            });

            following = !!followRecord; // true or false
        }
        
        res.status(200).json({
            success: true,
            message: profile,
            owner,
            following
        });
    } catch (error) {
        console.log(error);
    }
}

export const getRecipeByUser = async (req, res) => {
    try {

        let owner = req.id ? req.headers.userid === req.id : false;


        let recipes = await Recipe.findAll({ where: { userId: req.headers.userid } });

        res.status(200).json({ recipes, owner });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "something went wrong" });
    }
}

export const updateProfile = async (req, res) => {
    try {
        let { name, email, bio } = req.body;
         if (!req.id) {
            res.status(401).json({ message: "unnauthorization" });
            return;
        }
        let user = await User.findOne({ where: {id:req.id}  });
                if(!user){
                   res.status(401).json({ messgage: "user not found" });
                   return;
                }
        if (req.file) {
            let fileName ='profile/'+Date.now() + "-" + req.file.originalname;
            const command = new PutObjectCommand({
                Bucket: "recipe-share-9572",
                Key: fileName,
                Body: req.file.buffer,
                ContentType: req.file.mimetype,
            });
            await s3.send(command);
            if((user.toJSON()).key){
                const deleteCommand = new DeleteObjectCommand({
                Bucket: "recipe-share-9572",
                Key: (user.toJSON()).key,
                
                });
              await s3.send(deleteCommand);
            }
            const imageUrl = `https://recipe-share-9572.s3.ap-south-1.amazonaws.com/${fileName}`;
            await user.update({ name, email, bio, ProfileImage: imageUrl,key:fileName }, { where: { id: req.id } });
            res.status(200).json({ success: true, imageUrl });
            return;
        }

        await user.update({ name, email, bio }, { where: { id: req.id } })
        res.status(200).json({ success: true });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
}
