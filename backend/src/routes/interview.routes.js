const express = require('express');
const {generateinterviewreportcontroller} = require('../controller/interview.controller');
const { authtoken } = require('../middleware/auth.middleware');
const upload = require('../middleware/file.middleware');



const interviewrouter = express.Router()

interviewrouter.post('/generate',authtoken,upload.single('resume'),generateinterviewreportcontroller)

module.exports = interviewrouter