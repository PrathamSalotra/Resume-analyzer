import { Interviewcontext } from "../interview.context";
import { generateinterviewreport, getallinterviewreport, getreportbyid } from "../services/interview.api";
import React, { useContext } from 'react';

export const useinterview = () => {
    const context = useContext(Interviewcontext)
    if (!context) {
        throw new Error("UseInterview must be within the interview provider")
    }

    const { loading, setloading, report, setreport, reports, setreports } = context

    const generatereport = async ({ jobdescription, selfdescription, resume }) => {
        setloading(true)
        try {
            const result = await generateinterviewreport({ jobdescription, selfdescription, resume })
            setreport(result.interviewreport)
        } catch (err) {
            console.log(err)
        } finally {
            setloading(false)
        }
    }
    const getallreport = async () => {
        setloading(true)
        try {
            const result = await getallinterviewreport();
            setreports(result.allreport)
        } catch (err) {
            console.log(err)
        } finally {
            setloading(false)
        }
    }

    const getreportbyid = async (interviewid) => {
        setloading(true)
        try {
            const result = await getreportbyid(interviewid);
            setreport(result.interviewreport)
        } catch (err) {
            console.log(err)
        } finally {
            setloading(false)
        }
    }

    return {
        generatereport,
        getallreport,
        getreportbyid,
        loading,
        report,
        reports
    }
}