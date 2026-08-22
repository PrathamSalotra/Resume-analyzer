import { useParams } from "react-router-dom";
import { Interviewcontext } from "../interview.context";
import { generateinterviewreport, getallinterviewreport, getreportbyid as apiGetReportById, generatepdf, deletereport as apiDeleteReport } from "../services/interview.api";
import React, { useContext, useEffect } from 'react';

export const useinterview = () => {
    const context = useContext(Interviewcontext)
    if (!context) {
        throw new Error("UseInterview must be within the interview provider")
    }

    const { loading, setloading, report, setreport, reports, setreports } = context

    const generatereport = async ({ jobdescription, selfdescription, resume }) => {
        setloading(true)
        let result = null
        try {
            result = await generateinterviewreport({ jobdescription, selfdescription, resume })
            setreport(result.interviewreport)
        } catch (err) {
            console.log(err)
        } finally {
            setloading(false)
        }
        return result?.interviewreport
    }
    const getallreport = async () => {
        setloading(true)
        let result = null
        try {
            result = await getallinterviewreport();
            setreports(result.allreport)
        } catch (err) {
            console.log(err)
        } finally {
            setloading(false)
        }
        return result?.allreport
    }

    const getreportbyid = async (interviewid) => {
        setloading(true)
        let result = null
        try {
            result = await apiGetReportById(interviewid);
            setreport(result.interviewreport)
        } catch (err) {
            console.log(err)
        } finally {
            setloading(false)
        }
        console.log(result?.interviewreport)
        return result?.interviewreport
    }

    const generatepdffromhtml = async (interviewid) => {
        setloading(true)
        try {
            const result = await generatepdf(interviewid)
            if (result && result.html) {
                // Import html2pdf dynamically to prevent Vite SSR issues if any, though it's client-side
                const html2pdf = (await import('html2pdf.js')).default;
                
                const container = document.createElement('div');
                container.innerHTML = result.html;
                
                const opt = {
                    margin:       10,
                    filename:     `interview_report_${interviewid}.pdf`,
                    image:        { type: 'jpeg', quality: 0.98 },
                    html2canvas:  { scale: 2 },
                    jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
                };
                
                // html2pdf can directly process the DOM element
                html2pdf().set(opt).from(container).save();
            }
        }
        catch (err) {
            console.log(err)
        } finally {
            setloading(false)
        }
    }

    const deletereport = async (interviewid) => {
        setloading(true)
        try {
            await apiDeleteReport(interviewid);
            setreports(prev => prev.filter(r => r._id !== interviewid));
        } catch (err) {
            console.log(err)
        } finally {
            setloading(false)
        }
    }

    const { interviewid } = useParams();

    useEffect(() => {
        if (interviewid) {
            getreportbyid(interviewid)
        } else {
            getallreport()
        }
    }, [interviewid])

    return {
        generatereport,
        getallreport,
        getreportbyid,
        generatepdffromhtml,
        deletereport,
        loading,
        report,
        reports
    }
}