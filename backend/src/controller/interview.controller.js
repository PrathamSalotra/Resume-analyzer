const interviewreportmodel = require("../models/interviewreport.model");
const pdfparse = require("pdf-parse")
const { generateinterviewreport, generateresumepdf } = require("../services/ai.service")

async function generateinterviewreportcontroller(req, res) {
    const resumecontent = await (new pdfparse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const { selfdescription, jobdescription } = req.body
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

async function getinterviewreportbyidcontroller(req, res) {
    const { interviewid } = req.params
    const interviewreport = await interviewreportmodel.findOne({ _id: interviewid, user: req.user._id })
    if (!interviewreport) {
        return res.status(404).json({
            message: "Interview report not found"
        })
    }
    res.status(200).json({
        message: "interview report found",
        interviewreport
    })
}

async function getallinterviewreportcontroller(req, res) {
    const user = req.user
    const allreport = await interviewreportmodel.find({
        user: user._id
    }).sort({ createdAt: -1 }).select("-resumetext -selfdescription -jobdescription -__v -technicalquestions -behaviourquestions -skillgap -preparationplan")
    if (!allreport) {
        return res.status(404).json({
            message: "No report found"
        })
    }
    res.status(200).json({
        message: "Reports found",
        allreport
    })
}

async function generatepdffromhtmlcontroller(req, res) {
    const { interviewid } = req.params
    const interviewreport = await interviewreportmodel.findById(interviewid)

    if (!interviewreport) {
        return res.status(404).json({
            message: "Interview report not found"
        })
    }

    const { resume, jobdescription, selfdescription } = interviewreport
    const pdfbuffer = await generateresumepdf({ resume, jobdescription, selfdescription })
    res.set({
        "content-type": "application/pdf",
        "content-disposition": `attachment; filename=resume_${interviewid}.pdf`
    })
    res.send(pdfbuffer)
}
async function deletereportcontroller(req, res) {
    const { interviewid } = req.params;
    const deletedreport = await interviewreportmodel.findOneAndDelete({ _id: interviewid, user: req.user._id });
    if (!deletedreport) {
        return res.status(404).json({
            message: "Interview report not found or unauthorized"
        });
    }
    res.status(200).json({
        message: "Interview report deleted successfully"
    });
}

module.exports = { generateinterviewreportcontroller, getinterviewreportbyidcontroller, getallinterviewreportcontroller, generatepdffromhtmlcontroller, deletereportcontroller }