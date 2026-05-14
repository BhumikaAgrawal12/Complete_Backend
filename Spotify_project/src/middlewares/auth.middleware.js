const jwt=require("jsonwebtoken");

async function authArtist(req,res,next){
    const token=req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"Unauthorized"
        })
    }

    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        if(decoded.role!="artist"){
            return res.status(403).json({
                message:"you dont have access to create music"
            })
        }
        req.user=decoded;//ye user ki information ko request object me store krta hai taki controller me use kr sake
        next();//ye ensure krra hai ki ek request middleware se age badh rhi hai aur controller tk ja rhi hai
    } 
    catch (err) {
        console.log(err);
        return res.status(401).json({
            message:"Invalid token"
        })
    }
}

async function authUser(req,res,next){
    const token=req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"Unauthorized"
        })
    }
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        req.user=decoded;//ye user ki information ko request object me store krta hai taki controller me use kr sake
        next();//ye ensure krra hai ki ek request middleware se age badh rhi hai aur controller tk ja rhi hai
        if(decoded.role!="user"){
            return res.status(403).json({
                message:"you dont have access to create music"
            })
        }

    }catch{
        console.log(err);
        return res.status(401).json({
            message:"Invalid token"
        })
    }
}

module.exports={authArtist,authUser}