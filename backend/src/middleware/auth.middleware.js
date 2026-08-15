const jwt = require('jsonwebtoken')
const usermodel = require('../models/user.model')
const blacklistmodel = require('../models/blacklist.model')

async function authtoken(req,res,next) {
    const token = req.cookies.token
    if(!token){
        return res.status(400).json({
            message:"Unauthorized"
        })
    }
    const blacklistedtoken = await blacklistmodel.findOne({token})
    if(blacklistedtoken){
            return res.status(401).json({
                message:"token not valid"
            })
        }
    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const user = await usermodel.findOne({
            _id:decoded._id
        })
        if(!user){
            return res.status(401).json({
                message:"Unauthorized"
            })
        }
        req.user = user
        next()
    } catch (e) {
        return res.status(400).json({
            message:"Unauthorized"
        })
    } 
}

module.exports = {authtoken}