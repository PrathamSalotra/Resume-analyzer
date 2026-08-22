const usermodel = require('../models/user.model')
const blacklistmodel = require('../models/blacklist.model')
const jwt = require('jsonwebtoken')

async function registeruser(req, res) {
    const { username, email, password } = req.body

    if (!username || !password || !email) {
        return res.status(400).json({
            message: "Missing fields inside the register data"
        })
    }
    const userexists = await usermodel.findOne({
        $or: [
            { username },
            { email }
        ]
    })
    if (userexists) {
        return res.status(400).json({
            message: "User already exists"
        })
    }
    const user = await usermodel.create({
        username,
        email,
        password
    })

    const token = jwt.sign({
        _id: user._id
    }, process.env.JWT_SECRET, {
        expiresIn: '7d'
    })
    res.cookie("token", token, {
        sameSite: 'none',
        secure: true
    })

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
        }
    })
}

async function loginuser(req, res) {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({
            message: "missing credentials"
        })
    }
    const user = await usermodel.findOne({
        email
    })
    if (!user) {
        return res.status(400).json({
            message: "Invalid Credentials"
        })
    }
    const validpass = await user.comparepassword(password)

    if (!validpass) {
        return res.status(400).json({
            message: "Invalid Credentials"
        })
    }

    const token = jwt.sign({
        _id: user._id
    }, process.env.JWT_SECRET, {
        expiresIn: '7d'
    })
    res.cookie("token", token, {
        sameSite: 'none',
        secure: true
    })

    res.status(200).json({
        message: "User login successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
        }
    })
}

async function logoutuser(req, res) {
    const token = req.cookies.token
    if (token) {
        const blacklisttoken = await blacklistmodel.create({
            token
        })
    }
    res.clearCookie("token", {
        sameSite: 'none',
        secure: true
    })
    res.status(200).json({
        message: "user logged out successfully"
    })
}

async function getme(req, res) {
    const { user } = req
    const userdata = await usermodel.findById(user._id)
    if (!userdata) {
        return res.status(401).json({
            message: "Unauthorized user"
        })
    }
    res.status(200).json({
        message: "User fetched Successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
        }
    })

}

module.exports = { registeruser, loginuser, logoutuser, getme }