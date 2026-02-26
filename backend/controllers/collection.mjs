import Collection from "../models/collection.mjs";
import {col, Op} from "sequelize";

export const createCollection=async(req,res)=>{
    try {
        if(!req.id){
            res.status(200).json({message:"unauthorization"});
            return;
        }
        let {name}=req.body;
        if(!name){
            throw new Error("name must be provide");
        }
        let collection=await Collection.findOne({where:{[Op.and]:[{name},{userId:req.id}]}});
        if(collection){
            throw new Error("name is already exits");
        }
        collection=await Collection.create({name,userId:req.id});
        res.status(200).json({collection});
    } catch (error) {
        console.log(error);
        res.status(201).json({success:false,message:error.message});
    }
}




export const deleteCollection=async(req,res)=>{
    try {
        
        if(!req.id){
            res.status(200).json({message:"unauthorization"});
            return;
        }
        let {id}=req.params;
        let collection=await Collection.findOne({where:{[Op.and]:[{id,userId:req.id}]}});
        if(!collection){
            res.status(201).json({message:"collection not found"});
            return;
        }
        
        await collection.destroy();

        res.status(200).json({messsge:"delete"});
    } catch (error) {
        console.log(error);
    }
}