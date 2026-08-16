const interviewreportmodel = require("../models/interviewreport.model");
const pdfparse = require("pdf-parse")
const generateinterviewreport = require("../services/ai.service")

async function generateinterviewreportcontroller(req,res) {
    const resumecontent = await (new pdfparse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const {selfdescription,jobdescription} = req.body
    const interviewreportbyai = await generateinterviewreport({
        resume: resumecontent.text,
        selfdescription,
        jobdescription
    })
    const interviewreport = await interviewreportmodel.create({
        user: req.user._id,
        resumetext: resumecontent.text,
        selfdescription,
        jobdescription,
        ...interviewreportbyai,
    })
    res.status(201).json({
        message: "Interview report generated successfully",
        interviewreport
    })
}

module.exports = {generateinterviewreportcontroller}