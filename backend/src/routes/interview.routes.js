const express = require('express');
const { generateinterviewreportcontroller, getinterviewreportbyidcontroller, getallinterviewreportcontroller, generatepdffromhtmlcontroller, deletereportcontroller } = require('../controller/interview.controller');
const { authtoken } = require('../middleware/auth.middleware');
const upload = require('../middleware/file.middleware');



const interviewrouter = express.Router()

/**
 * generates a new interview report based on the data required
 */
interviewrouter.post('/generate', authtoken, upload.single('resume'), generateinterviewreportcontroller)

/**
 * gets a single interview report based on the interview id
 */
interviewrouter.get('/report/:interviewid', authtoken, getinterviewreportbyidcontroller)

interviewrouter.get('/report', authtoken, getallinterviewreportcontroller)

interviewrouter.post("/resume/pdf/:interviewid", authtoken, generatepdffromhtmlcontroller)

interviewrouter.delete('/report/:interviewid', authtoken, deletereportcontroller)

module.exports = interviewrouter