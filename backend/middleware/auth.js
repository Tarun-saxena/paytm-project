import jwt from "jsonwebtoken";

export default function auth(req,res,next){
    const authHeader= req.headers.authorization;
    if(!authHeader){
        return res.status(401).json({
            message:"authhHeader missing"
        })
    };
    const token= authHeader.split(" ")[1];

   try{ 
    const decoded=jwt.verify(token,process.env.JWT_SECRET);
    req.username=decoded.username;
    next();

}catch(e){
        return res.status(403).json({error:e});
    }

}