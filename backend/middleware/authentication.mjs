import jwt from "jsonwebtoken";


export default (req,res,next)=>{
    try {
       
        if(!req.headers.logged){
            
            next();
            return
        }
        
        
        let token=req.headers.token;
        
        if(!token){
            
            throw new Error();
        }
        let id;
        
        jwt.verify(token,"secret",function(error,decoded){
           if(error){
            throw new Error();
           }
          id=decoded;
          
        });
        req.id=id;
       
        next();
    } catch (error) {
      
        res.status(401).json({success:false,message:"unauthorization"});
    }
}