const express = require('express')
const authrouter = require('./routes/auth.routes')
const cookieparser = require("cookie-parser")
const cors = require('cors');

const app = express()
app.use(express.json())
app.use(cookieparser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use("/api/auth",authrouter)



module.exports = app