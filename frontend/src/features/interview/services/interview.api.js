import axios from "axios"

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
    withCredentials: true,
})

export const generateinterviewreport = async ({ jobdescription, resume, selfdescription }) => {
    const formdata = new FormData();
    formdata.append("jobdescription", jobdescription)
    formdata.append("selfdescription", selfdescription)
    formdata.append("resume", resume)
    const response = await api.post("/api/interview/generate", formdata, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })

    return response.data
}

export const getallinterviewreport = async () => {
    const response = await api.get("/api/interview/report")
    return response.data
}

export const getreportbyid = async (interviewid) => {
    const response = await api.get(`/api/interview/report/${interviewid}`)
    return response.data
}

export const generatepdf = async (interviewid) => {
    const response = await api.post(`/api/interview/resume/pdf/${interviewid}`, null, {
        responseType: 'blob'
    })
    return response.data
}

export const deletereport = async (interviewid) => {
    const response = await api.delete(`/api/interview/report/${interviewid}`)
    return response.data
}