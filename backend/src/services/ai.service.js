const { GoogleGenAI } = require('@google/genai')
const { z } = require('zod')
// const {zodToJsonSchema} = require("zod-to-json-schema")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API
})

const interviewreportschema = z.object({

    matchscore: z.number().describe("a score between 0 and 100 indicating how well the candidate's profile matches with the job description"),

    technicalquestions: z.array(z.object({
        question: z.string().describe("the technical questions that can be asked in the interview"),
        intention: z.string().describe("the intention for asking this questions in the interview"),
        answer: z.string().describe("how to answer this question, what points to cover what approach to take etc.")
    })).describe("technical questions that can be asked in an interview along with the intention of asking and how to answer them"),

    behaviourquestions: z.array(z.object({
        question: z.string().describe("the behavious questions that can be asked in the interview"),
        intention: z.string().describe("the intention for asking this questions in the interview"),
        answer: z.string().describe("how to answer this question, what points to cover what approach to take etc.")
    })).describe("behaviour questions that can be asked in an interview along with the intention of asking and how to answer them"),

    skillgap: z.array(z.object({
        skill: z.string().describe("the skill which the candidate is lacking"),
        severity: z.enum(["low", "medium", "high"]).describe("the severity of the skill gap i.e., low, medium, high")
    })).describe("skills that are lacking in the candidate compared to the job description with its severity"),

    preparationplan: z.array(z.object({
        day: z.number().describe("the day number in the preperation plan , starting from 1"),
        focus: z.string().describe("the main focus of the day in the preperation plan, e.g. data structures , web development, etc"),
        task: z.array(z.string()).describe("list of tasks to be done on this day to follow the preperation"),
    })).describe("A day wise preparation plan for the candidate to follow in order to prepare for the interview effectively"),

    title: z.string().describe("the title of the interview report that is generated"),
})

async function generateinterviewreport({ resume, selfdescription, jobdescription }) {

    const prompt = `Generate an interview report for the candidate with the following detail: Resume: ${resume} , Self Description: ${selfdescription} , Job Description: ${jobdescription}`
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: interviewreportschema.toJSONSchema()
        }
    })
    return JSON.parse(response.text)
}

module.exports = generateinterviewreport