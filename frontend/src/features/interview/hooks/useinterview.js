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
        let result = null
        try {
            const result = await generatepdf(interviewid)
            if (result && result.html) {
                const iframe = document.createElement('iframe');
                iframe.style.display = 'none';
                document.body.appendChild(iframe);
                iframe.contentDocument.write(result.html);
                iframe.contentDocument.close();
                setTimeout(() => {
                    iframe.contentWindow.print();
                    setTimeout(() => {
                        document.body.removeChild(iframe);
                    }, 2000);
                }, 500);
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