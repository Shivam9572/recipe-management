import User from "../models/user.mjs";
import Follow from "../models/follow.mjs";
import { Op, where } from "sequelize";
import user from "../models/user.mjs";

export const createFollow=async(req,res)=>{
   try {
      if(!req.id && !req.body.userId){
        res.status(201).json({message:"unauthorize"});
        return;
      }
      let {follow}=req.body;
    const userToFollow=await User.findOne({where:{id:req.id}});
    const userFollowing=await User.findOne({where:{id:req.body.userId}});
    if(!userToFollow && !userFollowing){
        res.status(201).json({message:"user not found"});
        return;
    }
    let check=await Follow.findOne({where:{followerId:follow?req.id:req.body.userId,followingId:follow?req.body.userId:req.id}});
    if(check){
        res.status(201).json({message:"user alredy"+(follow?"follow":"following")});
        return;
    }
    if(follow){
        await Follow.create({followerId:req.id,followingId:req.body.userId});
        await userToFollow.increment("followingCount",{by:1});
        await userFollowing.increment("followersCount",{by:1});
    }else{
          await Follow.destroy({where:{[Op.and]:[{followerId:req.id},{followingId:req.body.userId}]}});
          await userToFollow.decrement("followingCount",{by:1});
          await userFollowing.decrement("followersCount",{by:1});
          
          
    }
    
   
    res.status(200).json({success:true,following:follow});
   } catch (error) {
    console.log(error);
    res.status(500).json({success:false,message:"something went wrong"});
   }
}

export const unfollow=async(req,res)=>{
    try {
        const {email}=req.body;
        const userToUnfollow=await User.findOne({where:{email
        },raw:true});
        if(!userToUnfollow){
            return res.status(404).json({success:false,message:"user not found"});
        }
        const followingId=userToUnfollow.id;
        const follow=await Follow.findOne({where:{[Op.and]:[{followerId:req.id},{followingId}]}});
        if(!follow){
            return res.status(400).json({success:false,message:"you are not following this user"});
        }
        await Follow.destroy({where:{[Op.and]:[{followerId:req.id},{followingId}]}});
        res.status(200).json({success:true,message:"unfollowed successfully"});
    } catch (error) {
        console.log(error);
        res.status(500).json({success:false,message:error.message});
    }
}

export const getFollowers=async(req,res)=>{
    try {
        const followers=await Follow.findAll({
            where:{followingId:req.id},attributes:["id"],
            include:[{model:User,as:"follower",attributes:["name","email"]}]
        });
        res.status(200).json({success:true,data:followers});
    } catch (error) {
        console.log(error);
        res.status(500).json({success:false,message:error.message});
    }
}

export const getFollowing=async(req,res)=>{
    try {
        const following=await Follow.findAll({
            where:{followerId:req.id},attributes:["id"],
            include:[{model:User,as:"following",attributes:["name","email"]}]
        });
        res.status(200).json({success:true,data:following});
    } catch (error) {
        console.log(error);
        res.status(500).json({success:false,message:error.message});
    }
}