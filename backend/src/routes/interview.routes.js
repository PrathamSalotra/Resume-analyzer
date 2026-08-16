const express = require('express');
const {generateinterviewreport} = require('../controller/interview.controller');
const { authtoken } = require('../middleware/auth.middleware');
const upload = require('../middleware/file.middleware');



const interviewrouter = express.Router()

interviewrouter.post('/generate',authtoken,upload.single('resume'),generateinterviewreport)

module.exports = interviewrouter