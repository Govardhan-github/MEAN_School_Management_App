const jwt = require("jsonwebtoken")


function authenticateJWT(req,res, next) {
    const authHeader = req.header("Authorization");
    const token = authHeader && authHeader.split(" ")[1];
    if(!token){
        return res.status(401).json({
            error :"Access denued, token missing"
        })
    }
    try {
        const decodeed = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decodeed;
        next();
    } catch (error) {
        console.error("Jwt verification error");

        return res.status(400).json({error : "Invalid token"})
    }

}


module.exports = authenticateJWT;