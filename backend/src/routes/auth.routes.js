const {Router} = require('express');
const {registeruser,loginuser,logoutuser, getme} = require('../controller/auth.controller');
const { authtoken } = require('../middleware/auth.middleware');

const authrouter = Router()

/*
* @routes POST /api/auth/register
* @description Register a new user
* @access Public
*/

authrouter.post("/register",registeruser)
authrouter.post("/login",loginuser)
authrouter.get("/logout",logoutuser)
authrouter.get("/get-me",authtoken,getme)


module.exports = authrouter