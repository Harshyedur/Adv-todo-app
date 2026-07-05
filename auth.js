const JWT = require("jsonwebtoken");
const secret = "todoapp"

function auth(req,res,next){
    const token = req.headers.token;
    const verify = JWT.verify(token , secret)

    if(verify){
        req.userid = verify.id ;
        next()
    }else{
        res.status(403).json({
            message:"token invaild please try another one"
        })
    }
}

module.exports = ({
    auth,
    secret : "todoapp"
})