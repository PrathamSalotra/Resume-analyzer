const mongoose = require('mongoose')
const bcrypt = require('bcrypt');

const userschema = new mongoose.Schema({
    username:{
        type:String,
        unique:[true,"Username already taken"],
        required:[true,"Username is required"]
    },
    email:{
        type: String,
        unique:[true,"Account already created on this email"],
        required:true,
    },
    password:{
        type:String,
        required:true,
    }
})

userschema.pre("save",async function () {
    if(!this.isModified("password")){
        return
    }
    const hash = await bcrypt.hash(this.password,10)
    this.password = hash
    return
})

userschema.methods.comparepassword = async function(password){
    return await bcrypt.compare(password,this.password)
}

const usermodel = mongoose.model("user",userschema)

module.exports = usermodel