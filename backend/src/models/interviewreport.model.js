const mongoose = require('mongoose');

/**
 * -job description : String
 * -resume text : String
 * -self description : String
 * -matchscore : Number
 * -technical questions: 
 *      [{
 *          question:"",
 *          intention: "",
 *          answer:"",
 *      }]
 * -behaviour questions:
 *      [{
 *          question:"",
 *          intention: "",
 *          answer:"",
 *      }]
 * -skill gap:
 *      [{
 *          skill:"",
 *          severity:{
 *              type: String,
 *              enum:["low","medium","high"],
 *          },
 *      }]
 * -preperation plan: [{
 *          day:Number,
 *          focus: String,
 *          task:[String],
 *      }]
 */

const technicalquestionschema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, "question is required"]
    },
    intention: {
        type: String,
        required: [true, "intention is required"]
    },
    answer: {
        type: String,
        required: [true, "answer is required"]
    }
}, { _id: false })

const behaviourquestionschema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, "question is required"]
    },
    intention: {
        type: String,
        required: [true, "intention is required"]
    },
    answer: {
        type: String,
        required: [true, "answer is required"]
    }
}, { _id: false })

const skillgapschema = new mongoose.Schema({
    skill: {
        type: String,
        required: [true, "skill is required"]
    },
    severity: {
        type: String,
        enum: ["low", "medium", "high"],
        required: [true, "severity is required"]
    }
}, { _id: false })

const preparationplanschema = new mongoose.Schema({
    day: {
        type: Number,
        required: [true, "Day is required"]
    },
    focus: {
        type: String,
        required: [true, "Focus is required"]
    },
    task: [{
        type: String,
        required: [true, "Task is required"]
    }]
}, { _id: false })

const interviewschema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "title is required"]
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: [true, "User required to store the data"]
    },
    jobdescription: {
        type: String,
        required: [true, "job description in required"]
    },
    resumetext: {
        type: String,
    },
    selfdescription: {
        type: String,
    },
    matchscore: {
        type: Number,
        min: [0, "match score cannot be less than 0"],
        max: [100, "match score cannot be greater than 100"],
    },
    technicalquestions: [technicalquestionschema],
    behaviourquestions: [behaviourquestionschema],
    skillgap: [skillgapschema],
    preparationplan: [preparationplanschema],
}, { timestamps: true })

const interviewreportmodel = mongoose.model("Interviewreport", interviewschema)

module.exports = interviewreportmodel