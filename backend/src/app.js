const express = require('express')
const authrouter = require('./routes/auth.routes')
const cookieparser = require("cookie-parser")
const cors = require('cors');
const interviewrouter = require('./routes/interview.routes');

const app = express()

app.set("trust proxy", 1);
app.use(express.json())
app.use(cookieparser())
app.use(cors({
    origin: function (origin, callback) {
        if (!origin) return callback(null, true);
        
        const allowedOrigins = [
            process.env.FRONTEND_URL,
            "http://localhost:5173"
        ];
        
        if (origin.endsWith('.vercel.app') || allowedOrigins.includes(origin)) {
            return callback(null, origin);
        }
        
        return callback(null, process.env.FRONTEND_URL || "http://localhost:5173");
    },
    credentials:true
}))


app.use("/api/auth",authrouter)
app.use("/api/interview",interviewrouter)



module.exports = app