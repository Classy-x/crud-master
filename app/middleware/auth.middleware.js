const jwt = require("jsonwebtoken");

const auth = (req, res, next)=>{
    try{
        const header = req.headers.authorization;
        if(!header){
            return res.status(401).json({
                message : "Auth header missing"
            })
        }
        // const token = header.split(" ")[1] 
        const decoded = jwt.verify(header,process.env.JWT_SECRET)     
        req.user = decoded;   
        next();

    }catch{
        return res.status(401).json({
            message : "Invalid auth token"
        })
    }
}
module.exports = auth;