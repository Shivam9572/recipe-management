import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import User from "../models/user.mjs";
export const login = async (req, res) => {
    try {
        let { email, password } = req.body;
        if (!email || !password) {
            throw new Error("details must be required");
        }

        let user = await User.findOne({ where: { email: email } });
        if (!user) {
            res.status(201).json({ success: false, message: "user not found" });
            return;
        }
        user = user.toJSON();
        
        bcrypt.compare(password, user.password, function (error, hash) {
            if (error) {
                console.log(error);
                throw new Error("Password is not correct");

            }
            if (!hash) {
                res.status(201).json({ success: false, message: "password is not correct" });
                return
            } else {
                let token = jwt.sign(user.id, "secret");
                if (!token) {
                    throw new Error("token not gernated");
                }
                delete user["password"];
                
                res.status(200).json({ success: true, token: token ,user});
            }
        });


    } catch (error) {
        console.log(error);
        res.status(201).json({ success: false, message: error.message });
    }
}

export const register = async (req, res) => {
    try {
        let { name, email, password, cPassword } = req.body;

        if (!name || !email || !password || !cPassword) {
            throw new Error("details must be required");
        }
        if (password !== cPassword) {
            throw new Error("password does not match");
        }
        let user = await User.findOne({ where: { email } });
        if (user) {
            throw new Error("Email is already regitered");
        }

        let hashPassword = await bcrypt.hash(password, 10);
        await User.create({ name, email, password: hashPassword, bio: bio ? bio : "" });

        res.status(200).json({ "success": true });
    } catch (error) {
        console.log(error);
        res.status(201).json({ "success": false, message: error.message });
    }
}
export const me=async(req,res)=>{
    try {
         let user=await User.findOne({where:{id:req.id},attributes:["id","email"]});
         if(!user){
            res.status(201).json({message:"user not found"});
            return;

         }
         res.status(200).json({user});
    } catch (error) {
        console.log(error);
        res.status(201).json({message:error.message});
    }
}